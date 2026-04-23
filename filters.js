/**
 * Filters Module - Handles all filtering logic
 */

const Filters = {
    /**
     * Apply all filters in correct order: Search → Filters → Sorting → Pagination
     */
    applyFilters(products, state) {
        let filtered = [...products];

        // 1. Apply search filter
        if (state.searchQuery) {
            filtered = this.filterBySearch(filtered, state.searchQuery);
        }

        // 2. Apply category filter
        if (state.filters.categories && state.filters.categories.length > 0) {
            filtered = this.filterByCategory(filtered, state.filters.categories);
        }

        // 3. Apply price range filter
        if (state.filters.priceRange) {
            filtered = this.filterByPrice(filtered, state.filters.priceRange);
        }

        // 4. Apply rating filter
        if (state.filters.ratings && state.filters.ratings.length > 0) {
            filtered = this.filterByRating(filtered, state.filters.ratings);
        }

        // 5. Apply sorting
        if (state.sort) {
            filtered = this.sortProducts(filtered, state.sort);
        }

        return filtered;
    },

    /**
     * Search filter with debounce support
     */
    filterBySearch(products, query) {
        const lowerQuery = query.toLowerCase().trim();
        if (!lowerQuery) return products;

        return products.filter(product => {
            const title = product.title.toLowerCase();
            const description = product.description.toLowerCase();
            const category = product.category.toLowerCase();

            return (
                title.includes(lowerQuery) ||
                description.includes(lowerQuery) ||
                category.includes(lowerQuery)
            );
        });
    },

    /**
     * Category filter (multi-select)
     */
    filterByCategory(products, categories) {
        if (!categories || categories.length === 0) return products;
        return products.filter(product => 
            categories.includes(product.category)
        );
    },

    /**
     * Price range filter
     */
    filterByPrice(products, priceRange) {
        const { min, max } = priceRange;
        return products.filter(product => 
            product.price >= min && product.price <= max
        );
    },

    /**
     * Rating filter
     */
    filterByRating(products, ratings) {
        if (!ratings || ratings.length === 0) return products;
        
        const minRating = Math.min(...ratings);
        return products.filter(product => 
            product.rating.rate >= minRating
        );
    },

    /**
     * Sort products
     */
    sortProducts(products, sortType) {
        const sorted = [...products];

        switch (sortType) {
            case 'price-low':
                sorted.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                sorted.sort((a, b) => b.price - a.price);
                break;
            case 'name-asc':
                sorted.sort((a, b) => a.title.localeCompare(b.title));
                break;
            case 'rating':
                sorted.sort((a, b) => b.rating.rate - a.rating.rate);
                break;
            default:
                // Keep original order (relevance)
                break;
        }

        return sorted;
    },

    /**
     * Apply pagination
     */
    paginate(products, page, itemsPerPage = 12) {
        const startIndex = (page - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        return products.slice(startIndex, endIndex);
    },

    /**
     * Get total pages
     */
    getTotalPages(totalItems, itemsPerPage = 12) {
        return Math.ceil(totalItems / itemsPerPage);
    },

    /**
     * Get unique categories from products
     */
    getCategories(products) {
        const categories = new Set(products.map(p => p.category));
        return Array.from(categories).sort();
    },

    /**
     * Get price range from products
     */
    getPriceRange(products) {
        if (products.length === 0) return { min: 0, max: 1000 };
        
        const prices = products.map(p => p.price);
        return {
            min: Math.floor(Math.min(...prices)),
            max: Math.ceil(Math.max(...prices))
        };
    },

    /**
     * Highlight search matches in text
     */
    highlightMatches(text, query) {
        if (!query) return text;
        
        const regex = new RegExp(`(${query})`, 'gi');
        return text.replace(regex, '<mark>$1</mark>');
    },

    /**
     * Debounce function for search
     */
    debounce(func, delay = 300) {
        let timeoutId;
        return function(...args) {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => func.apply(this, args), delay);
        };
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Filters;
}
