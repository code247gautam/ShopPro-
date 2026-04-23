/**
 * Cart Module - Handles shopping cart functionality with LocalStorage
 */

const Cart = {
    STORAGE_KEY: 'shopping_cart',

    /**
     * Initialize cart from LocalStorage
     */
    init() {
        return this.getCart();
    },

    /**
     * Get cart from LocalStorage
     */
    getCart() {
        try {
            const cart = localStorage.getItem(this.STORAGE_KEY);
            return cart ? JSON.parse(cart) : [];
        } catch (error) {
            console.error('Error reading cart:', error);
            return [];
        }
    },

    /**
     * Save cart to LocalStorage
     */
    saveCart(cart) {
        try {
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(cart));
            return true;
        } catch (error) {
            console.error('Error saving cart:', error);
            return false;
        }
    },

    /**
     * Add product to cart
     */
    addToCart(product, quantity = 1) {
        const cart = this.getCart();
        const existingItem = cart.find(item => item.id === product.id);

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({
                id: product.id,
                title: product.title,
                price: product.price,
                image: product.image,
                category: product.category,
                quantity: quantity,
                discount: product.discount || 0
            });
        }

        this.saveCart(cart);
        return cart;
    },

    /**
     * Remove product from cart
     */
    removeFromCart(productId) {
        let cart = this.getCart();
        cart = cart.filter(item => item.id !== productId);
        this.saveCart(cart);
        return cart;
    },

    /**
     * Update product quantity
     */
    updateQuantity(productId, quantity) {
        const cart = this.getCart();
        const item = cart.find(item => item.id === productId);

        if (item) {
            if (quantity <= 0) {
                return this.removeFromCart(productId);
            }
            item.quantity = quantity;
            this.saveCart(cart);
        }

        return cart;
    },

    /**
     * Clear entire cart
     */
    clearCart() {
        this.saveCart([]);
        return [];
    },

    /**
     * Get cart total
     */
    getTotal(cart = null) {
        const items = cart || this.getCart();
        return items.reduce((total, item) => {
            const itemPrice = item.price * item.quantity;
            const discount = (itemPrice * item.discount) / 100;
            return total + (itemPrice - discount);
        }, 0);
    },

    /**
     * Get cart item count
     */
    getItemCount(cart = null) {
        const items = cart || this.getCart();
        return items.reduce((count, item) => count + item.quantity, 0);
    },

    /**
     * Get cart item quantity
     */
    getItemQuantity(productId) {
        const cart = this.getCart();
        const item = cart.find(item => item.id === productId);
        return item ? item.quantity : 0;
    },

    /**
     * Check if product is in cart
     */
    isInCart(productId) {
        const cart = this.getCart();
        return cart.some(item => item.id === productId);
    },

    /**
     * Get cart item by ID
     */
    getCartItem(productId) {
        const cart = this.getCart();
        return cart.find(item => item.id === productId);
    },

    /**
     * Calculate discount amount
     */
    getDiscountAmount(item) {
        return (item.price * item.quantity * item.discount) / 100;
    },

    /**
     * Calculate item total
     */
    getItemTotal(item) {
        const subtotal = item.price * item.quantity;
        const discount = this.getDiscountAmount(item);
        return subtotal - discount;
    },

    /**
     * Get cart summary
     */
    getSummary() {
        const cart = this.getCart();
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const totalDiscount = cart.reduce((sum, item) => sum + this.getDiscountAmount(item), 0);
        const total = this.getTotal(cart);

        return {
            itemCount: this.getItemCount(cart),
            subtotal: subtotal,
            discount: totalDiscount,
            total: total,
            items: cart
        };
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Cart;
}
