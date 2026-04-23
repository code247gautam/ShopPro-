/**
 * Product Detail Module - Handles product detail page functionality
 */

const ProductDetail = {
    product: null,
    quantity: 1,
    products: [],

    /**
     * Initialize product detail page
     */
    async init() {
        UI.loadDarkModePreference();
        this.setupThemeToggle();
        
        // Get product ID from URL
        const productId = this.getProductIdFromURL();
        
        if (!productId) {
            window.location.href = 'index.html';
            return;
        }

        // Load products
        await this.loadProducts();
        
        // Find and display product
        this.product = this.products.find(p => p.id === parseInt(productId));
        
        if (!this.product) {
            window.location.href = 'index.html';
            return;
        }

        this.renderProductDetail();
        this.renderRelatedProducts();
        this.setupEventListeners();
        this.updateCartBadge();
        this.updateWishlistBadge();
    },

    /**
     * Get product ID from URL
     */
    getProductIdFromURL() {
        const params = new URLSearchParams(window.location.search);
        return params.get('id');
    },

    /**
     * Load products from API
     */
    async loadProducts() {
        try {
            this.products = await API.getProducts();
        } catch (error) {
            console.error('Error loading products:', error);
            this.showToast('Failed to load product details');
        }
    },

    /**
     * Render product detail
     */
    renderProductDetail() {
        const p = this.product;

        // Update breadcrumb
        document.getElementById('categoryLink').href = `index.html?category=${p.category}`;
        document.getElementById('productBreadcrumb').textContent = p.title;

        // Update product info
        document.getElementById('productCategory').textContent = p.category;
        document.getElementById('productTitle').textContent = p.title;
        document.getElementById('productDescription').textContent = p.description || 'High-quality product with excellent features and durability.';

        // Update price
        const discountedPrice = p.price * (1 - (p.discount || 0) / 100);
        document.getElementById('currentPrice').textContent = `₹${discountedPrice.toFixed(0)}`;
        document.getElementById('originalPrice').textContent = `₹${p.price.toFixed(0)}`;
        document.getElementById('discountBadge').textContent = `${p.discount || 0}% OFF`;

        // Update rating
        const rating = p.rating || 4.5;
        const ratingCount = Math.floor(Math.random() * 500) + 50;
        document.getElementById('ratingValue').textContent = rating.toFixed(1);
        document.getElementById('reviewCount').textContent = ratingCount;
        this.renderStars(rating);

        // Update stock status
        const stockStatus = document.getElementById('stockStatus');
        if (p.stock > 0) {
            stockStatus.classList.add('in-stock');
            stockStatus.classList.remove('out-of-stock');
            stockStatus.innerHTML = '<i class="fas fa-check-circle"></i><span>In Stock</span>';
        } else {
            stockStatus.classList.add('out-of-stock');
            stockStatus.classList.remove('in-stock');
            stockStatus.innerHTML = '<i class="fas fa-times-circle"></i><span>Out of Stock</span>';
        }

        // Update meta
        document.getElementById('productSKU').textContent = `SKU-${p.id}`;
        document.getElementById('productAvailability').textContent = p.stock > 0 ? 'In Stock' : 'Out of Stock';

        // Update main image
        document.getElementById('mainImage').src = p.image;

        // Render thumbnails (using same image multiple times for demo)
        this.renderThumbnails();

        // Render features
        this.renderFeatures();

        // Update wishlist button
        this.updateWishlistButton();
    },

    /**
     * Render star rating
     */
    renderStars(rating) {
        const starsContainer = document.getElementById('ratingStars');
        let starsHTML = '';
        
        for (let i = 1; i <= 5; i++) {
            if (i <= Math.floor(rating)) {
                starsHTML += '<span class="star"><i class="fas fa-star"></i></span>';
            } else if (i - rating < 1) {
                starsHTML += '<span class="star"><i class="fas fa-star-half-alt"></i></span>';
            } else {
                starsHTML += '<span class="star empty"><i class="fas fa-star"></i></span>';
            }
        }
        
        starsContainer.innerHTML = starsHTML;
    },

    /**
     * Render thumbnails
     */
    renderThumbnails() {
        const gallery = document.getElementById('thumbnailGallery');
        const images = [
            this.product.image,
            this.product.image,
            this.product.image,
            this.product.image
        ];

        gallery.innerHTML = images.map((img, index) => `
            <div class="thumbnail ${index === 0 ? 'active' : ''}" data-index="${index}">
                <img src="${img}" alt="Product thumbnail ${index + 1}">
            </div>
        `).join('');

        // Add click handlers
        gallery.querySelectorAll('.thumbnail').forEach(thumb => {
            thumb.addEventListener('click', (e) => {
                gallery.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
                e.currentTarget.classList.add('active');
                document.getElementById('mainImage').src = images[e.currentTarget.dataset.index];
            });
        });
    },

    /**
     * Render features
     */
    renderFeatures() {
        const features = [
            'Premium quality materials',
            'Durable and long-lasting',
            'Easy to use and maintain',
            'Excellent customer support',
            'Warranty included',
            'Fast and free shipping'
        ];

        const featuresList = document.getElementById('featuresList');
        featuresList.innerHTML = features.map(feature => `<li>${feature}</li>`).join('');
    },

    /**
     * Render related products
     */
    renderRelatedProducts() {
        const related = this.products
            .filter(p => p.category === this.product.category && p.id !== this.product.id)
            .slice(0, 4);

        const grid = document.getElementById('relatedGrid');
        grid.innerHTML = related.map(p => {
            const discountedPrice = p.price * (1 - (p.discount || 0) / 100);
            return `
                <div class="product-card">
                    <div class="product-image">
                        <img src="${p.image}" alt="${p.title}" onerror="this.src='https://via.placeholder.com/200x200?text=Product'">
                        <div class="product-badge">${p.discount || 0}% OFF</div>
                        <button class="wishlist-btn" data-product-id="${p.id}">
                            <i class="fas fa-heart"></i>
                        </button>
                    </div>
                    <div class="product-info">
                        <div class="product-category">${p.category}</div>
                        <div class="product-title">${p.title}</div>
                        <div class="product-rating">
                            <div class="stars">
                                ${Array(5).fill(0).map((_, i) => `
                                    <span class="star ${i < Math.floor(p.rating || 4) ? '' : 'empty'}">
                                        <i class="fas fa-star"></i>
                                    </span>
                                `).join('')}
                            </div>
                        </div>
                        <div class="product-price">
                            ${p.discount > 0 ? `<span class="original">₹${p.price.toFixed(0)}</span>` : ''}
                            ₹${discountedPrice.toFixed(0)}
                        </div>
                        <div class="product-actions">
                            <button class="btn btn-primary add-to-cart-btn" data-product-id="${p.id}">
                                <i class="fas fa-shopping-cart"></i> Add
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        // Add event listeners for related products
        grid.querySelectorAll('.add-to-cart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const productId = parseInt(e.currentTarget.dataset.productId);
                const product = this.products.find(p => p.id === productId);
                if (product) {
                    Cart.addToCart(product, 1);
                    this.updateCartBadge();
                    this.showToast(`${product.title} added to cart!`);
                }
            });
        });

        grid.querySelectorAll('.wishlist-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const productId = parseInt(e.currentTarget.dataset.productId);
                const product = this.products.find(p => p.id === productId);
                if (product) {
                    Wishlist.toggleWishlist(product);
                    this.updateWishlistBadge();
                    const isInWishlist = Wishlist.isInWishlist(productId);
                    this.showToast(isInWishlist ? 'Added to wishlist!' : 'Removed from wishlist!');
                    e.currentTarget.classList.toggle('active', isInWishlist);
                }
            });
        });
    },

    /**
     * Setup event listeners
     */
    setupEventListeners() {
        // Quantity controls
        document.getElementById('decreaseQty').addEventListener('click', () => {
            if (this.quantity > 1) {
                this.quantity--;
                document.getElementById('quantity').value = this.quantity;
            }
        });

        document.getElementById('increaseQty').addEventListener('click', () => {
            this.quantity++;
            document.getElementById('quantity').value = this.quantity;
        });

        // Add to cart
        document.getElementById('addToCartBtn').addEventListener('click', () => {
            if (this.product.stock > 0) {
                Cart.addToCart(this.product, this.quantity);
                this.updateCartBadge();
                this.showToast(`${this.product.title} added to cart!`);
                this.quantity = 1;
                document.getElementById('quantity').value = 1;
            } else {
                this.showToast('Product is out of stock');
            }
        });

        // Wishlist
        document.getElementById('wishlistBtn').addEventListener('click', () => {
            Wishlist.toggleWishlist(this.product);
            this.updateWishlistButton();
            this.updateWishlistBadge();
            const isInWishlist = Wishlist.isInWishlist(this.product.id);
            this.showToast(isInWishlist ? 'Added to wishlist!' : 'Removed from wishlist!');
        });

        // Theme toggle
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                UI.toggleDarkMode();
                this.updateThemeIcon();
            });
        }
    },

    /**
     * Update wishlist button
     */
    updateWishlistButton() {
        const btn = document.getElementById('wishlistBtn');
        const isInWishlist = Wishlist.isInWishlist(this.product.id);
        btn.classList.toggle('active', isInWishlist);
    },

    /**
     * Update cart badge
     */
    updateCartBadge() {
        const badge = document.getElementById('cartBadge');
        badge.textContent = Cart.getItemCount();
    },

    /**
     * Update wishlist badge
     */
    updateWishlistBadge() {
        const badge = document.getElementById('wishlistBadge');
        badge.textContent = Wishlist.getItemCount();
    },

    /**
     * Setup theme toggle
     */
    setupThemeToggle() {
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            const isDarkMode = document.body.classList.contains('dark-mode');
            themeToggle.innerHTML = isDarkMode ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
        }
    },

    /**
     * Update theme icon
     */
    updateThemeIcon() {
        const themeToggle = document.getElementById('themeToggle');
        const isDarkMode = document.body.classList.contains('dark-mode');
        if (themeToggle) {
            themeToggle.innerHTML = isDarkMode ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
        }
    },

    /**
     * Show toast notification
     */
    showToast(message) {
        const toast = document.getElementById('toast');
        const toastMessage = document.getElementById('toastMessage');
        if (toast && toastMessage) {
            toastMessage.textContent = message;
            toast.classList.add('show');
            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        }
    }
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    ProductDetail.init();
});
