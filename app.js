/**
 * Main Application Module - Orchestrates all functionality
 */

const App = {
    // State management
    state: {
        products: [],
        filteredProducts: [],
        cart: [],
        wishlist: [],
        filters: {
            categories: [],
            priceRange: { min: 0, max: 100000 },
            ratings: []
        },
        searchQuery: '',
        sort: '',
        page: 1,
        itemsPerPage: 12
    },

    /**
     * Initialize application
     */
    async init() {
        console.log('Initializing ShopHub...');

        // Load preferences
        UI.loadDarkModePreference();
        const savedViewMode = localStorage.getItem('viewMode') || 'grid';
        UI.switchViewMode(savedViewMode);

        // Load data
        await this.loadProducts();
        this.state.cart = Cart.init();
        this.state.wishlist = Wishlist.init();

        // Render categories showcase
        this.renderCategoryShowcase();

        // Setup event listeners
        this.setupEventListeners();

        // Initial render
        this.render();

        console.log('ShopHub initialized successfully');
    },

    /**
     * Render category showcase
     */
    renderCategoryShowcase() {
        const categoriesScroll = document.getElementById('categoriesScroll');
        if (!categoriesScroll) return;

        const categories = Filters.getCategories(this.state.products);
        const categoryIcons = {
            'mobiles': 'fas fa-mobile-alt',
            'laptops': 'fas fa-laptop',
            'tvs': 'fas fa-tv',
            'cameras': 'fas fa-camera',
            'electronics': 'fas fa-plug',
            'fashion': 'fas fa-shirt',
            'groceries': 'fas fa-shopping-basket',
            'stationery': 'fas fa-pen',
            'home': 'fas fa-home',
            'beauty': 'fas fa-spa',
            'sports': 'fas fa-dumbbell',
            'books': 'fas fa-book',
            'toys': 'fas fa-cube',
            'furniture': 'fas fa-chair',
            'jewelry': 'fas fa-ring'
        };

        categoriesScroll.innerHTML = categories.map(category => {
            const icon = categoryIcons[category] || 'fas fa-box';
            
            return `
                <div class="category-item" data-category="${category}">
                    <div class="category-icon">
                        <i class="${icon}"></i>
                    </div>
                    <div class="category-label">${UI.formatCategoryName(category)}</div>
                </div>
            `;
        }).join('');

        // Add click handlers
        document.querySelectorAll('.category-item').forEach(item => {
            item.addEventListener('click', (e) => {
                // Remove active class from all items
                document.querySelectorAll('.category-item').forEach(i => i.classList.remove('active'));
                // Add active class to clicked item
                e.currentTarget.classList.add('active');
                
                const category = e.currentTarget.dataset.category;
                this.filterByCategory(category);
            });
        });
    },

    /**
     * Filter by category from showcase
     */
    filterByCategory(category) {
        // Clear other filters
        this.state.filters.categories = [category];
        this.state.searchQuery = '';
        this.state.sort = '';
        this.state.page = 1;

        // Update UI
        document.getElementById('searchInput').value = '';
        document.querySelectorAll('.category-checkbox').forEach(cb => {
            cb.checked = cb.value === category;
        });
        document.querySelectorAll('.rating-checkbox').forEach(cb => cb.checked = false);
        document.getElementById('sortSelect').value = '';

        // Scroll to products
        document.querySelector('.products-section').scrollIntoView({ behavior: 'smooth' });

        // Render
        this.render();
    },

    /**
     * Load products from API
     */
    async loadProducts() {
        try {
            this.state.products = await API.getProducts();
            
            // Set initial price range (for Indian prices)
            const priceRange = Filters.getPriceRange(this.state.products);
            this.state.filters.priceRange = priceRange;

            // Render category filters
            const categories = Filters.getCategories(this.state.products);
            UI.renderCategoryFilters(categories);

            // Update price range display
            this.updatePriceRangeDisplay();
        } catch (error) {
            console.error('Error loading products:', error);
            UI.showToast('Failed to load products. Using cached data.');
        }
    },

    /**
     * Setup all event listeners
     */
    setupEventListeners() {
        // Search
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('input', Filters.debounce((e) => {
                this.state.searchQuery = e.target.value;
                this.state.page = 1;
                this.render();
            }, 300));
        }

        // Category filters
        document.addEventListener('change', (e) => {
            if (e.target.classList.contains('category-checkbox')) {
                this.updateCategoryFilters();
            }
            if (e.target.classList.contains('rating-checkbox')) {
                this.updateRatingFilters();
            }
        });

        // Price range
        const priceRange = document.getElementById('priceRange');
        if (priceRange) {
            priceRange.addEventListener('input', (e) => this.updatePriceRange(e));
            // Initialize gradient on load
            const maxValue = 100000;
            const percentage = (priceRange.value / maxValue) * 100;
            priceRange.style.setProperty('--slider-value', percentage + '%');
        }

        // Sort
        const sortSelect = document.getElementById('sortSelect');
        if (sortSelect) {
            sortSelect.addEventListener('change', (e) => {
                this.state.sort = e.target.value;
                this.state.page = 1;
                this.render();
            });
        }

        // View toggle
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const mode = e.currentTarget.dataset.view;
                UI.switchViewMode(mode);
                this.render();
            });
        });

        // Filter toggle (mobile)
        const filterToggle = document.getElementById('filterToggle');
        if (filterToggle) {
            filterToggle.addEventListener('click', () => UI.toggleFiltersSidebar());
        }

        // Close filters
        const closeFilters = document.getElementById('closeFilters');
        if (closeFilters) {
            closeFilters.addEventListener('click', () => UI.closeFiltersSidebar());
        }

        // Clear filters
        const clearFilters = document.getElementById('clearFilters');
        if (clearFilters) {
            clearFilters.addEventListener('click', () => this.clearAllFilters());
        }

        // Reset filters button
        const resetFiltersBtn = document.getElementById('resetFiltersBtn');
        if (resetFiltersBtn) {
            resetFiltersBtn.addEventListener('click', () => this.clearAllFilters());
        }

        // Theme toggle
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                UI.toggleDarkMode();
                this.updateThemeIcon();
            });
        }

        // Scroll to top
        const scrollToTop = document.getElementById('scrollToTop');
        if (scrollToTop) {
            scrollToTop.addEventListener('click', () => UI.scrollToTop());
        }

        window.addEventListener('scroll', () => UI.updateScrollToTopButton());

        // Carousel
        this.setupCarousel();

        // Product interactions (delegated)
        document.addEventListener('click', (e) => {
            if (e.target.closest('.add-to-cart-btn')) {
                const productId = parseInt(e.target.closest('.add-to-cart-btn').dataset.productId);
                this.addToCart(productId);
            }

            if (e.target.closest('.wishlist-btn')) {
                const productId = parseInt(e.target.closest('.wishlist-btn').dataset.productId);
                this.toggleWishlist(productId);
            }

            if (e.target.closest('.view-details-btn')) {
                const productId = parseInt(e.target.closest('.view-details-btn').dataset.productId);
                window.location.href = `product-detail.html?id=${productId}`;
            }

            if (e.target.closest('.filter-tag button')) {
                const filterType = e.target.closest('.filter-tag button').dataset.filterType;
                const filterValue = e.target.closest('.filter-tag button').dataset.filterValue;
                this.removeFilter(filterType, filterValue);
            }
        });
    },

    /**
     * Setup carousel functionality
     */
    setupCarousel() {
        let currentSlide = 0;
        const slides = document.querySelectorAll('.carousel-slide');
        const indicators = document.querySelectorAll('.indicator');
        const totalSlides = slides.length;
        let autoSlideInterval;

        const showSlide = (index) => {
            slides.forEach(slide => slide.classList.remove('active'));
            indicators.forEach(indicator => indicator.classList.remove('active'));

            slides[index].classList.add('active');
            indicators[index].classList.add('active');
        };

        const nextSlide = () => {
            currentSlide = (currentSlide + 1) % totalSlides;
            showSlide(currentSlide);
        };

        const prevSlide = () => {
            currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
            showSlide(currentSlide);
        };

        const startAutoSlide = () => {
            autoSlideInterval = setInterval(nextSlide, 4000);
        };

        const stopAutoSlide = () => {
            clearInterval(autoSlideInterval);
        };

        // Event listeners
        const nextBtn = document.getElementById('nextSlide');
        const prevBtn = document.getElementById('prevSlide');
        const carousel = document.querySelector('.carousel');

        if (nextBtn) nextBtn.addEventListener('click', () => {
            nextSlide();
            stopAutoSlide();
            startAutoSlide();
        });

        if (prevBtn) prevBtn.addEventListener('click', () => {
            prevSlide();
            stopAutoSlide();
            startAutoSlide();
        });

        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                currentSlide = index;
                showSlide(currentSlide);
                stopAutoSlide();
                startAutoSlide();
            });
        });

        if (carousel) {
            carousel.addEventListener('mouseenter', stopAutoSlide);
            carousel.addEventListener('mouseleave', startAutoSlide);
        }

        // Start auto-slide
        startAutoSlide();
    },

    /**
     * Update category filters
     */
    updateCategoryFilters() {
        const checkboxes = document.querySelectorAll('.category-checkbox:checked');
        this.state.filters.categories = Array.from(checkboxes).map(cb => cb.value);
        this.state.page = 1;
        this.render();
    },

    /**
     * Update rating filters
     */
    updateRatingFilters() {
        const checkboxes = document.querySelectorAll('.rating-checkbox:checked');
        this.state.filters.ratings = Array.from(checkboxes).map(cb => parseInt(cb.value));
        this.state.page = 1;
        this.render();
    },

    /**
     * Update price range
     */
    updatePriceRange(e) {
        const priceRange = document.getElementById('priceRange');
        const priceMax = parseInt(priceRange.value);
        const maxValue = 100000;
        const percentage = (priceMax / maxValue) * 100;

        // Update CSS variable for gradient progress
        priceRange.style.setProperty('--slider-value', percentage + '%');

        this.state.filters.priceRange = { min: 0, max: priceMax };
        this.updatePriceRangeDisplay();
        this.state.page = 1;
        this.render();
    },

    /**
     * Update price range display
     */
    updatePriceRangeDisplay() {
        const priceDisplay = document.getElementById('priceDisplay');
        const maxPrice = this.state.filters.priceRange.max;

        if (priceDisplay) priceDisplay.textContent = `₹0 - ₹${maxPrice}`;
    },

    /**
     * Clear all filters
     */
    clearAllFilters() {
        this.state.filters = {
            categories: [],
            priceRange: { min: 0, max: 100000 },
            ratings: []
        };
        this.state.searchQuery = '';
        this.state.sort = '';
        this.state.page = 1;

        // Reset UI
        document.getElementById('searchInput').value = '';
        document.querySelectorAll('.category-checkbox').forEach(cb => cb.checked = false);
        document.querySelectorAll('.rating-checkbox').forEach(cb => cb.checked = false);
        const priceRange = document.getElementById('priceRange');
        if (priceRange) {
            priceRange.value = 100000;
            priceRange.style.setProperty('--slider-value', '100%');
        }
        document.getElementById('sortSelect').value = '';

        this.updatePriceRangeDisplay();
        this.render();
    },

    /**
     * Remove specific filter
     */
    removeFilter(filterType, filterValue) {
        switch (filterType) {
            case 'category':
                this.state.filters.categories = this.state.filters.categories.filter(c => c !== filterValue);
                document.querySelector(`.category-checkbox[value="${filterValue}"]`).checked = false;
                break;
            case 'price':
                this.state.filters.priceRange = { min: 0, max: 100000 };
                const priceRange = document.getElementById('priceRange');
                if (priceRange) {
                    priceRange.value = 100000;
                    priceRange.style.setProperty('--slider-value', '100%');
                }
                this.updatePriceRangeDisplay();
                break;
            case 'rating':
                this.state.filters.ratings = this.state.filters.ratings.filter(r => r !== parseInt(filterValue));
                document.querySelector(`.rating-checkbox[value="${filterValue}"]`).checked = false;
                break;
        }

        this.state.page = 1;
        this.render();
    },

    /**
     * Add product to cart
     */
    addToCart(productId) {
        const product = this.state.products.find(p => p.id === productId);
        if (product) {
            Cart.addToCart(product, 1);
            this.state.cart = Cart.getCart();
            UI.updateCartBadge(Cart.getItemCount());
            UI.showToast(`${product.title} added to cart!`);
            UI.closeFiltersSidebar();
        }
    },

    /**
     * Toggle wishlist
     */
    toggleWishlist(productId) {
        const product = this.state.products.find(p => p.id === productId);
        if (product) {
            Wishlist.toggleWishlist(product);
            this.state.wishlist = Wishlist.getWishlist();
            UI.updateWishlistBadge(Wishlist.getItemCount());

            const isInWishlist = Wishlist.isInWishlist(productId);
            UI.showToast(isInWishlist ? `${product.title} added to wishlist!` : `${product.title} removed from wishlist!`);

            // Update wishlist button
            document.querySelectorAll(`.wishlist-btn[data-product-id="${productId}"]`).forEach(btn => {
                btn.classList.toggle('active', isInWishlist);
            });
        }
    },

    /**
     * View product details (placeholder for future implementation)
     */
    viewProductDetails(productId) {
        // In a full implementation, this would navigate to a product detail page
        const product = this.state.products.find(p => p.id === productId);
        if (product) {
            UI.showToast(`Viewing ${product.title}`);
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
     * Render the application
     */
    render() {
        // Apply filters
        this.state.filteredProducts = Filters.applyFilters(this.state.products, this.state);

        // Get pagination info
        const totalPages = Filters.getTotalPages(this.state.filteredProducts.length, this.state.itemsPerPage);

        // Paginate
        const paginatedProducts = Filters.paginate(
            this.state.filteredProducts,
            this.state.page,
            this.state.itemsPerPage
        );

        // Render products
        const productsGrid = document.getElementById('productsGrid');
        if (productsGrid) {
            if (paginatedProducts.length === 0) {
                UI.showNoResults(productsGrid);
            } else {
                UI.hideNoResults();
                UI.renderProducts(paginatedProducts, productsGrid, this.state.wishlist);
            }
        }

        // Render pagination
        if (totalPages > 1) {
            UI.renderPagination(this.state.page, totalPages, (page) => {
                this.state.page = page;
                this.render();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }

        // Update active filters display
        UI.renderActiveFilters(this.state.filters);

        // Update badges
        UI.updateCartBadge(Cart.getItemCount());
        UI.updateWishlistBadge(Wishlist.getItemCount());
    }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
