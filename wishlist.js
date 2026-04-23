/**
 * Wishlist Module - Handles wishlist functionality with LocalStorage
 */

const Wishlist = {
    STORAGE_KEY: 'wishlist',

    /**
     * Initialize wishlist from LocalStorage
     */
    init() {
        return this.getWishlist();
    },

    /**
     * Get wishlist from LocalStorage
     */
    getWishlist() {
        try {
            const wishlist = localStorage.getItem(this.STORAGE_KEY);
            return wishlist ? JSON.parse(wishlist) : [];
        } catch (error) {
            console.error('Error reading wishlist:', error);
            return [];
        }
    },

    /**
     * Save wishlist to LocalStorage
     */
    saveWishlist(wishlist) {
        try {
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(wishlist));
            return true;
        } catch (error) {
            console.error('Error saving wishlist:', error);
            return false;
        }
    },

    /**
     * Add product to wishlist
     */
    addToWishlist(product) {
        const wishlist = this.getWishlist();
        
        // Check if already in wishlist
        if (!wishlist.find(item => item.id === product.id)) {
            wishlist.push({
                id: product.id,
                title: product.title,
                price: product.price,
                image: product.image,
                category: product.category,
                rating: product.rating,
                addedAt: new Date().toISOString()
            });
            this.saveWishlist(wishlist);
        }

        return wishlist;
    },

    /**
     * Remove product from wishlist
     */
    removeFromWishlist(productId) {
        let wishlist = this.getWishlist();
        wishlist = wishlist.filter(item => item.id !== productId);
        this.saveWishlist(wishlist);
        return wishlist;
    },

    /**
     * Toggle product in wishlist
     */
    toggleWishlist(product) {
        if (this.isInWishlist(product.id)) {
            return this.removeFromWishlist(product.id);
        } else {
            return this.addToWishlist(product);
        }
    },

    /**
     * Check if product is in wishlist
     */
    isInWishlist(productId) {
        const wishlist = this.getWishlist();
        return wishlist.some(item => item.id === productId);
    },

    /**
     * Get wishlist item count
     */
    getItemCount() {
        return this.getWishlist().length;
    },

    /**
     * Clear entire wishlist
     */
    clearWishlist() {
        this.saveWishlist([]);
        return [];
    },

    /**
     * Get wishlist item by ID
     */
    getWishlistItem(productId) {
        const wishlist = this.getWishlist();
        return wishlist.find(item => item.id === productId);
    },

    /**
     * Move item from wishlist to cart
     */
    moveToCart(productId) {
        const item = this.getWishlistItem(productId);
        if (item) {
            Cart.addToCart(item, 1);
            this.removeFromWishlist(productId);
            return true;
        }
        return false;
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Wishlist;
}
