/**
 * UI Module - Handles all UI rendering and interactions
 */

const UI = {
    /**
     * Render product card
     */
    createProductCard(product, isInWishlist = false) {
        const discountedPrice = product.price * (1 - product.discount / 100);
        const stars = this.renderStars(product.rating.rate);

        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.title}" loading="lazy" onerror="this.src='https://via.placeholder.com/300x300?text=No+Image'">
                ${product.discount > 0 ? `<span class="product-badge">-${product.discount}%</span>` : ''}
                <button class="wishlist-btn ${isInWishlist ? 'active' : ''}" data-product-id="${product.id}" aria-label="Add to wishlist">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-title">${product.title}</h3>
                <div class="product-rating">
                    <div class="stars">${stars}</div>
                    <span class="rating-count">(${product.rating.count})</span>
                </div>
                <div class="product-price">
                    ${product.discount > 0 ? `<span class="original">₹${product.price.toFixed(0)}</span>` : ''}
                    ₹${discountedPrice.toFixed(0)}
                </div>
                <div class="product-actions">
                    <button class="btn btn-primary add-to-cart-btn" data-product-id="${product.id}">
                        <i class="fas fa-shopping-cart"></i>
                        <span>Add</span>
                    </button>
                    <button class="btn btn-secondary view-details-btn" data-product-id="${product.id}">
                        <i class="fas fa-eye"></i>
                    </button>
                </div>
            </div>
        `;

        return card;
    },

    /**
     * Render star rating
     */
    renderStars(rating) {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 !== 0;
        let starsHTML = '';

        for (let i = 0; i < 5; i++) {
            if (i < fullStars) {
                starsHTML += '<i class="fas fa-star star"></i>';
            } else if (i === fullStars && hasHalfStar) {
                starsHTML += '<i class="fas fa-star-half-alt star"></i>';
            } else {
                starsHTML += '<i class="far fa-star star empty"></i>';
            }
        }

        return starsHTML;
    },

    /**
     * Render products grid
     */
    renderProducts(products, container, wishlist = []) {
        container.innerHTML = '';

        if (products.length === 0) {
            this.showNoResults(container);
            return;
        }

        products.forEach(product => {
            const isInWishlist = wishlist.some(item => item.id === product.id);
            const card = this.createProductCard(product, isInWishlist);
            container.appendChild(card);
        });
    },

    /**
     * Show no results message
     */
    showNoResults(container) {
        container.innerHTML = '';
        const noResults = document.getElementById('noResults');
        if (noResults) {
            noResults.style.display = 'block';
        }
    },

    /**
     * Hide no results message
     */
    hideNoResults() {
        const noResults = document.getElementById('noResults');
        if (noResults) {
            noResults.style.display = 'none';
        }
    },

    /**
     * Render pagination
     */
    renderPagination(currentPage, totalPages, onPageChange) {
        const pagination = document.getElementById('pagination');
        if (!pagination) return;

        pagination.innerHTML = '';

        // Previous button
        const prevBtn = document.createElement('button');
        prevBtn.textContent = 'Previous';
        prevBtn.className = currentPage === 1 ? 'disabled' : '';
        prevBtn.disabled = currentPage === 1;
        prevBtn.addEventListener('click', () => {
            if (currentPage > 1) onPageChange(currentPage - 1);
        });
        pagination.appendChild(prevBtn);

        // Page numbers
        const startPage = Math.max(1, currentPage - 2);
        const endPage = Math.min(totalPages, currentPage + 2);

        if (startPage > 1) {
            const firstBtn = document.createElement('button');
            firstBtn.textContent = '1';
            firstBtn.addEventListener('click', () => onPageChange(1));
            pagination.appendChild(firstBtn);

            if (startPage > 2) {
                const dots = document.createElement('span');
                dots.textContent = '...';
                dots.style.padding = '0.5rem 0.25rem';
                pagination.appendChild(dots);
            }
        }

        for (let i = startPage; i <= endPage; i++) {
            const pageBtn = document.createElement('button');
            pageBtn.textContent = i;
            pageBtn.className = i === currentPage ? 'active' : '';
            pageBtn.addEventListener('click', () => onPageChange(i));
            pagination.appendChild(pageBtn);
        }

        if (endPage < totalPages) {
            if (endPage < totalPages - 1) {
                const dots = document.createElement('span');
                dots.textContent = '...';
                dots.style.padding = '0.5rem 0.25rem';
                pagination.appendChild(dots);
            }

            const lastBtn = document.createElement('button');
            lastBtn.textContent = totalPages;
            lastBtn.addEventListener('click', () => onPageChange(totalPages));
            pagination.appendChild(lastBtn);
        }

        // Next button
        const nextBtn = document.createElement('button');
        nextBtn.textContent = 'Next';
        nextBtn.className = currentPage === totalPages ? 'disabled' : '';
        nextBtn.disabled = currentPage === totalPages;
        nextBtn.addEventListener('click', () => {
            if (currentPage < totalPages) onPageChange(currentPage + 1);
        });
        pagination.appendChild(nextBtn);
    },

    /**
     * Update cart badge
     */
    updateCartBadge(count) {
        const badge = document.getElementById('cartBadge');
        if (badge) {
            badge.textContent = count;
        }
    },

    /**
     * Update wishlist badge
     */
    updateWishlistBadge(count) {
        const badge = document.getElementById('wishlistBadge');
        if (badge) {
            badge.textContent = count;
        }
    },

    /**
     * Show toast notification
     */
    showToast(message, duration = 3000) {
        const toast = document.getElementById('toast');
        const toastMessage = document.getElementById('toastMessage');

        if (toast && toastMessage) {
            toastMessage.textContent = message;
            toast.classList.add('show');

            setTimeout(() => {
                toast.classList.remove('show');
            }, duration);
        }
    },

    /**
     * Render category filters
     */
    renderCategoryFilters(categories) {
        const container = document.getElementById('categoryFilter');
        if (!container) return;

        container.innerHTML = '';
        categories.forEach(category => {
            const label = document.createElement('label');
            label.className = 'checkbox-label';
            label.innerHTML = `
                <input type="checkbox" value="${category}" class="category-checkbox">
                <span>${this.formatCategoryName(category)}</span>
            `;
            container.appendChild(label);
        });
    },

    /**
     * Format category name for display
     */
    formatCategoryName(category) {
        return category
            .split(' ')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    },

    /**
     * Render active filter tags
     */
    renderActiveFilters(filters) {
        const filterTags = document.getElementById('filterTags');
        const activeFiltersContainer = document.getElementById('activeFilters');

        if (!filterTags || !activeFiltersContainer) return;

        filterTags.innerHTML = '';
        let hasFilters = false;

        // Category filters
        if (filters.categories && filters.categories.length > 0) {
            hasFilters = true;
            filters.categories.forEach(category => {
                const tag = this.createFilterTag(category, 'category', category);
                filterTags.appendChild(tag);
            });
        }

        // Price range filter
        if (filters.priceRange && (filters.priceRange.min > 0 || filters.priceRange.max < 1000)) {
            hasFilters = true;
            const tag = this.createFilterTag(
                `$${filters.priceRange.min} - $${filters.priceRange.max}`,
                'price',
                'price'
            );
            filterTags.appendChild(tag);
        }

        // Rating filters
        if (filters.ratings && filters.ratings.length > 0) {
            hasFilters = true;
            filters.ratings.forEach(rating => {
                const tag = this.createFilterTag(`${rating}+ Stars`, 'rating', rating);
                filterTags.appendChild(tag);
            });
        }

        activeFiltersContainer.style.display = hasFilters ? 'block' : 'none';
    },

    /**
     * Create filter tag element
     */
    createFilterTag(label, type, value) {
        const tag = document.createElement('div');
        tag.className = 'filter-tag';
        tag.innerHTML = `
            <span>${label}</span>
            <button data-filter-type="${type}" data-filter-value="${value}" aria-label="Remove filter">
                <i class="fas fa-times"></i>
            </button>
        `;
        return tag;
    },

    /**
     * Toggle dark mode
     */
    toggleDarkMode() {
        const isDarkMode = document.body.classList.toggle('dark-mode');
        localStorage.setItem('darkMode', isDarkMode);
        return isDarkMode;
    },

    /**
     * Load dark mode preference
     */
    loadDarkModePreference() {
        const isDarkMode = localStorage.getItem('darkMode') === 'true';
        if (isDarkMode) {
            document.body.classList.add('dark-mode');
        }
        return isDarkMode;
    },

    /**
     * Show/hide scroll to top button
     */
    updateScrollToTopButton() {
        const scrollBtn = document.getElementById('scrollToTop');
        if (!scrollBtn) return;

        if (window.scrollY > 300) {
            scrollBtn.classList.add('show');
        } else {
            scrollBtn.classList.remove('show');
        }
    },

    /**
     * Scroll to top
     */
    scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    },

    /**
     * Toggle filters sidebar on mobile
     */
    toggleFiltersSidebar() {
        const sidebar = document.getElementById('filtersSidebar');
        if (sidebar) {
            sidebar.classList.toggle('open');
        }
    },

    /**
     * Close filters sidebar
     */
    closeFiltersSidebar() {
        const sidebar = document.getElementById('filtersSidebar');
        if (sidebar) {
            sidebar.classList.remove('open');
        }
    },

    /**
     * Switch view mode (grid/list)
     */
    switchViewMode(mode) {
        const grid = document.getElementById('productsGrid');
        if (grid) {
            if (mode === 'list') {
                grid.classList.add('list-view');
            } else {
                grid.classList.remove('list-view');
            }
        }

        // Update active button
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.view === mode) {
                btn.classList.add('active');
            }
        });

        localStorage.setItem('viewMode', mode);
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = UI;
}
