/**
 * API Module - Handles all data fetching and caching
 */

const API = {
    BASE_URL: 'https://fakestoreapi.com',
    CACHE_KEY: 'products_cache',
    CACHE_DURATION: 1000 * 60 * 60, // 1 hour

    /**
     * Fetch all products with caching
     */
    async getProducts() {
        try {
            // Use our comprehensive product database directly
            // Products are defined in js/products-data.js with local image paths
            const products = PRODUCTS_DATA || this.getFallbackProducts();
            
            // Cache the results
            this.saveToCache(products);
            return products;
        } catch (error) {
            console.error('API Error:', error);
            // Return fallback data
            return this.getFallbackProducts();
        }
    },

    /**
     * Get single product by ID
     */
    async getProductById(id) {
        try {
            const response = await fetch(`${this.BASE_URL}/products/${id}`);
            if (!response.ok) throw new Error('Product not found');
            
            const product = await response.json();
            return {
                ...product,
                rating: {
                    rate: Math.random() * 2 + 3,
                    count: Math.floor(Math.random() * 500) + 50
                },
                inStock: Math.random() > 0.1,
                discount: Math.random() > 0.7 ? Math.floor(Math.random() * 30) + 10 : 0
            };
        } catch (error) {
            console.error('Error fetching product:', error);
            return null;
        }
    },

    /**
     * Get products by category
     */
    async getProductsByCategory(category) {
        try {
            const response = await fetch(`${this.BASE_URL}/products/category/${category}`);
            if (!response.ok) throw new Error('Category not found');
            
            const products = await response.json();
            return products.map(product => ({
                ...product,
                rating: {
                    rate: Math.random() * 2 + 3,
                    count: Math.floor(Math.random() * 500) + 50
                },
                inStock: Math.random() > 0.1,
                discount: Math.random() > 0.7 ? Math.floor(Math.random() * 30) + 10 : 0
            }));
        } catch (error) {
            console.error('Error fetching category:', error);
            return [];
        }
    },

    /**
     * Get all categories
     */
    async getCategories() {
        try {
            const response = await fetch(`${this.BASE_URL}/products/categories`);
            if (!response.ok) throw new Error('Failed to fetch categories');
            return await response.json();
        } catch (error) {
            console.error('Error fetching categories:', error);
            return ['electronics', 'jewelery', 'men\'s clothing', 'women\'s clothing'];
        }
    },

    /**
     * Cache management
     */
    saveToCache(data) {
        try {
            const cacheData = {
                data,
                timestamp: Date.now()
            };
            localStorage.setItem(this.CACHE_KEY, JSON.stringify(cacheData));
        } catch (error) {
            console.warn('Cache save failed:', error);
        }
    },

    getFromCache() {
        try {
            const cached = localStorage.getItem(this.CACHE_KEY);
            if (!cached) return null;

            const { data, timestamp } = JSON.parse(cached);
            
            // Check if cache is still valid
            if (Date.now() - timestamp > this.CACHE_DURATION) {
                localStorage.removeItem(this.CACHE_KEY);
                return null;
            }

            return data;
        } catch (error) {
            console.warn('Cache retrieval failed:', error);
            return null;
        }
    },

    /**
     * Fallback products for offline mode (Indian Prices in ₹)
     * Comprehensive product database with all Flipkart categories
     */
    getFallbackProducts() {
        return [
            // MOBILES
            { id: 1, title: 'iPhone 15 Pro', price: 129999, description: 'Latest Apple smartphone with A17 Pro chip', category: 'mobiles', image: 'https://images.unsplash.com/photo-1592286927505-1def25115558?w=300&h=300&fit=crop', rating: { rate: 4.8, count: 245 }, inStock: true, discount: 5 },
            { id: 2, title: 'Samsung Galaxy S24', price: 79999, description: 'Flagship Android phone with 200MP camera', category: 'mobiles', image: 'https://images.unsplash.com/photo-1511707267537-b85faf00021e?w=300&h=300&fit=crop', rating: { rate: 4.7, count: 312 }, inStock: true, discount: 8 },
            { id: 3, title: 'OnePlus 12', price: 64999, description: 'Fast charging flagship killer', category: 'mobiles', image: 'https://images.unsplash.com/photo-1511707267537-b85faf00021e?w=300&h=300&fit=crop', rating: { rate: 4.6, count: 189 }, inStock: true, discount: 10 },
            { id: 4, title: 'Xiaomi 14', price: 54999, description: 'Budget flagship with great camera', category: 'mobiles', image: 'https://images.unsplash.com/photo-1511707267537-b85faf00021e?w=300&h=300&fit=crop', rating: { rate: 4.5, count: 267 }, inStock: true, discount: 12 },
            { id: 5, title: 'Realme 12 Pro', price: 24999, description: 'Mid-range phone with 50MP camera', category: 'mobiles', image: 'https://images.unsplash.com/photo-1511707267537-b85faf00021e?w=300&h=300&fit=crop', rating: { rate: 4.4, count: 156 }, inStock: true, discount: 15 },

            // LAPTOPS
            { id: 6, title: 'MacBook Pro 16"', price: 239999, description: 'M3 Max chip with 36GB RAM', category: 'laptops', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300&h=300&fit=crop', rating: { rate: 4.9, count: 178 }, inStock: true, discount: 0 },
            { id: 7, title: 'Dell XPS 15', price: 149999, description: 'Intel i7 with RTX 4060', category: 'laptops', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300&h=300&fit=crop', rating: { rate: 4.7, count: 234 }, inStock: true, discount: 8 },
            { id: 8, title: 'HP Pavilion 15', price: 54999, description: 'Intel i5 with 8GB RAM', category: 'laptops', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300&h=300&fit=crop', rating: { rate: 4.3, count: 145 }, inStock: true, discount: 12 },
            { id: 9, title: 'Lenovo ThinkPad', price: 89999, description: 'Business laptop with 16GB RAM', category: 'laptops', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300&h=300&fit=crop', rating: { rate: 4.6, count: 198 }, inStock: true, discount: 10 },
            { id: 10, title: 'ASUS VivoBook', price: 44999, description: 'Lightweight laptop for students', category: 'laptops', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300&h=300&fit=crop', rating: { rate: 4.4, count: 167 }, inStock: true, discount: 15 },

            // TVS
            { id: 11, title: 'Samsung 55" 4K Smart TV', price: 49999, description: '4K UHD with HDR10+', category: 'tvs', image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=300&h=300&fit=crop', rating: { rate: 4.6, count: 289 }, inStock: true, discount: 20 },
            { id: 12, title: 'LG 65" OLED TV', price: 129999, description: 'Premium OLED display', category: 'tvs', image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=300&h=300&fit=crop', rating: { rate: 4.8, count: 156 }, inStock: true, discount: 10 },
            { id: 13, title: 'Sony 43" Full HD TV', price: 29999, description: 'Full HD with Dolby Atmos', category: 'tvs', image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=300&h=300&fit=crop', rating: { rate: 4.5, count: 234 }, inStock: true, discount: 15 },
            { id: 14, title: 'Mi 50" 4K Smart TV', price: 34999, description: 'Budget 4K with smart features', category: 'tvs', image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=300&h=300&fit=crop', rating: { rate: 4.4, count: 312 }, inStock: true, discount: 25 },

            // CAMERAS
            { id: 15, title: 'Canon EOS R5', price: 379999, description: 'Professional mirrorless camera', category: 'cameras', image: 'https://images.unsplash.com/photo-1606986628025-35d57e735ae0?w=300&h=300&fit=crop', rating: { rate: 4.8, count: 89 }, inStock: true, discount: 5 },
            { id: 16, title: 'Sony A6700', price: 189999, description: 'Compact mirrorless with 26MP', category: 'cameras', image: 'https://images.unsplash.com/photo-1606986628025-35d57e735ae0?w=300&h=300&fit=crop', rating: { rate: 4.7, count: 123 }, inStock: true, discount: 8 },
            { id: 17, title: 'Nikon D850', price: 249999, description: 'Professional DSLR camera', category: 'cameras', image: 'https://images.unsplash.com/photo-1606986628025-35d57e735ae0?w=300&h=300&fit=crop', rating: { rate: 4.6, count: 98 }, inStock: true, discount: 10 },
            { id: 18, title: 'GoPro Hero 12', price: 44999, description: 'Action camera with 5.3K video', category: 'cameras', image: 'https://images.unsplash.com/photo-1606986628025-35d57e735ae0?w=300&h=300&fit=crop', rating: { rate: 4.5, count: 267 }, inStock: true, discount: 12 },

            // ELECTRONICS
            { id: 19, title: 'Wireless Headphones', price: 5999, description: 'Premium headphones with noise cancellation', category: 'electronics', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop', rating: { rate: 4.5, count: 128 }, inStock: true, discount: 15 },
            { id: 20, title: 'Smart Watch', price: 14999, description: 'Advanced fitness tracking smartwatch', category: 'electronics', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop', rating: { rate: 4.2, count: 95 }, inStock: true, discount: 10 },
            { id: 21, title: 'Bluetooth Speaker', price: 3999, description: 'Portable speaker with 12-hour battery', category: 'electronics', image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=300&fit=crop', rating: { rate: 4.4, count: 234 }, inStock: true, discount: 20 },
            { id: 22, title: 'USB-C Charger', price: 1299, description: '65W fast charging adapter', category: 'electronics', image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=300&h=300&fit=crop', rating: { rate: 4.6, count: 456 }, inStock: true, discount: 10 },

            // FASHION - MEN
            { id: 23, title: 'Casual T-Shirt', price: 499, description: 'Comfortable cotton t-shirt', category: 'fashion', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop', rating: { rate: 4.0, count: 156 }, inStock: true, discount: 20 },
            { id: 24, title: 'Running Shoes', price: 3999, description: 'Professional running shoes with cushioning', category: 'fashion', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop', rating: { rate: 4.6, count: 203 }, inStock: true, discount: 25 },
            { id: 25, title: 'Formal Shirt', price: 1299, description: 'Premium cotton formal shirt', category: 'fashion', image: 'https://images.unsplash.com/photo-1596399514409-afb8c7c1b1a8?w=300&h=300&fit=crop', rating: { rate: 4.3, count: 178 }, inStock: true, discount: 15 },
            { id: 26, title: 'Denim Jeans', price: 1999, description: 'Slim fit denim jeans', category: 'fashion', image: 'https://images.unsplash.com/photo-1542272604-787c62d465d1?w=300&h=300&fit=crop', rating: { rate: 4.4, count: 267 }, inStock: true, discount: 18 },
            { id: 27, title: 'Winter Jacket', price: 4999, description: 'Warm winter jacket', category: 'fashion', image: 'https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=300&h=300&fit=crop', rating: { rate: 4.5, count: 145 }, inStock: true, discount: 20 },

            // FASHION - WOMEN
            { id: 28, title: 'Summer Dress', price: 1999, description: 'Light and breezy summer dress', category: 'fashion', image: 'https://images.unsplash.com/photo-1595777712802-e2c19bff1b48?w=300&h=300&fit=crop', rating: { rate: 4.3, count: 142 }, inStock: true, discount: 30 },
            { id: 29, title: 'Saree', price: 2999, description: 'Traditional silk saree', category: 'fashion', image: 'https://images.unsplash.com/photo-1609122416994-94deaf6bbb3f?w=300&h=300&fit=crop', rating: { rate: 4.6, count: 189 }, inStock: true, discount: 15 },
            { id: 30, title: 'Kurti', price: 899, description: 'Casual cotton kurti', category: 'fashion', image: 'https://images.unsplash.com/photo-1609122416994-94deaf6bbb3f?w=300&h=300&fit=crop', rating: { rate: 4.4, count: 234 }, inStock: true, discount: 20 },
            { id: 31, title: 'Lehenga', price: 4999, description: 'Festive lehenga choli', category: 'fashion', image: 'https://images.unsplash.com/photo-1609122416994-94deaf6bbb3f?w=300&h=300&fit=crop', rating: { rate: 4.7, count: 156 }, inStock: true, discount: 10 },

            // GROCERIES
            { id: 32, title: 'Basmati Rice 5kg', price: 599, description: 'Premium basmati rice', category: 'groceries', image: 'https://images.unsplash.com/photo-1586985289688-cacf913bb591?w=300&h=300&fit=crop', rating: { rate: 4.5, count: 567 }, inStock: true, discount: 5 },
            { id: 33, title: 'Sunflower Oil 1L', price: 199, description: 'Pure sunflower cooking oil', category: 'groceries', image: 'https://images.unsplash.com/photo-1587734356604-28ac84c925c0?w=300&h=300&fit=crop', rating: { rate: 4.4, count: 423 }, inStock: true, discount: 8 },
            { id: 34, title: 'Atta Flour 5kg', price: 349, description: 'Whole wheat flour', category: 'groceries', image: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd64b73?w=300&h=300&fit=crop', rating: { rate: 4.6, count: 312 }, inStock: true, discount: 10 },
            { id: 35, title: 'Sugar 1kg', price: 49, description: 'White sugar', category: 'groceries', image: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd64b73?w=300&h=300&fit=crop', rating: { rate: 4.3, count: 234 }, inStock: true, discount: 5 },
            { id: 36, title: 'Tea Leaves 500g', price: 299, description: 'Premium black tea', category: 'groceries', image: 'https://images.unsplash.com/photo-1597318972826-c0e0c1e8e8c0?w=300&h=300&fit=crop', rating: { rate: 4.5, count: 289 }, inStock: true, discount: 12 },
            { id: 37, title: 'Coffee Powder 250g', price: 399, description: 'Instant coffee powder', category: 'groceries', image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b3f4?w=300&h=300&fit=crop', rating: { rate: 4.4, count: 178 }, inStock: true, discount: 15 },

            // STATIONERY
            { id: 38, title: 'Notebook Set', price: 299, description: 'Pack of 3 notebooks', category: 'stationery', image: 'https://images.unsplash.com/photo-1507842217343-583f20270319?w=300&h=300&fit=crop', rating: { rate: 4.3, count: 234 }, inStock: true, discount: 10 },
            { id: 39, title: 'Pen Set', price: 199, description: 'Pack of 10 ballpoint pens', category: 'stationery', image: 'https://images.unsplash.com/photo-1606933248051-5ce98adc9d2e?w=300&h=300&fit=crop', rating: { rate: 4.4, count: 345 }, inStock: true, discount: 15 },
            { id: 40, title: 'Pencil Box', price: 499, description: 'Wooden pencil box with 50 pencils', category: 'stationery', image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=300&h=300&fit=crop', rating: { rate: 4.5, count: 189 }, inStock: true, discount: 20 },
            { id: 41, title: 'A4 Paper Ream', price: 349, description: '500 sheets A4 paper', category: 'stationery', image: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd64b73?w=300&h=300&fit=crop', rating: { rate: 4.6, count: 267 }, inStock: true, discount: 8 },

            // HOME & KITCHEN
            { id: 42, title: 'Non-Stick Cookware Set', price: 2999, description: '5-piece non-stick cookware', category: 'home', image: 'https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=300&h=300&fit=crop', rating: { rate: 4.5, count: 234 }, inStock: true, discount: 20 },
            { id: 43, title: 'Mixer Grinder', price: 3499, description: '750W mixer grinder', category: 'home', image: 'https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=300&h=300&fit=crop', rating: { rate: 4.4, count: 178 }, inStock: true, discount: 15 },
            { id: 44, title: 'Microwave Oven', price: 8999, description: '25L microwave oven', category: 'home', image: 'https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=300&h=300&fit=crop', rating: { rate: 4.6, count: 289 }, inStock: true, discount: 10 },
            { id: 45, title: 'Bed Sheet Set', price: 1299, description: 'Cotton bed sheet set', category: 'home', image: 'https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=300&h=300&fit=crop', rating: { rate: 4.3, count: 145 }, inStock: true, discount: 25 },

            // BEAUTY & PERSONAL CARE
            { id: 46, title: 'Face Wash', price: 299, description: 'Gentle face wash for all skin types', category: 'beauty', image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=300&h=300&fit=crop', rating: { rate: 4.4, count: 456 }, inStock: true, discount: 10 },
            { id: 47, title: 'Moisturizer Cream', price: 599, description: 'Hydrating moisturizer', category: 'beauty', image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=300&h=300&fit=crop', rating: { rate: 4.5, count: 312 }, inStock: true, discount: 15 },
            { id: 48, title: 'Shampoo', price: 399, description: 'Hair shampoo for all hair types', category: 'beauty', image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=300&h=300&fit=crop', rating: { rate: 4.3, count: 234 }, inStock: true, discount: 12 },

            // SPORTS & OUTDOORS
            { id: 49, title: 'Yoga Mat', price: 799, description: 'Non-slip yoga mat', category: 'sports', image: 'https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=300&h=300&fit=crop', rating: { rate: 4.4, count: 189 }, inStock: true, discount: 15 },
            { id: 50, title: 'Dumbbells Set', price: 2999, description: '20kg dumbbell set', category: 'sports', image: 'https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=300&h=300&fit=crop', rating: { rate: 4.6, count: 267 }, inStock: true, discount: 10 },
            { id: 51, title: 'Cricket Bat', price: 1999, description: 'Professional cricket bat', category: 'sports', image: 'https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=300&h=300&fit=crop', rating: { rate: 4.5, count: 145 }, inStock: true, discount: 20 },

            // BOOKS
            { id: 52, title: 'The Alchemist', price: 299, description: 'Paulo Coelho bestseller', category: 'books', image: 'https://images.unsplash.com/photo-1507842217343-583f20270319?w=300&h=300&fit=crop', rating: { rate: 4.7, count: 567 }, inStock: true, discount: 10 },
            { id: 53, title: 'Atomic Habits', price: 399, description: 'James Clear self-help book', category: 'books', image: 'https://images.unsplash.com/photo-1507842217343-583f20270319?w=300&h=300&fit=crop', rating: { rate: 4.8, count: 423 }, inStock: true, discount: 15 },
            { id: 54, title: 'Sapiens', price: 599, description: 'Yuval Noah Harari history book', category: 'books', image: 'https://images.unsplash.com/photo-1507842217343-583f20270319?w=300&h=300&fit=crop', rating: { rate: 4.6, count: 312 }, inStock: true, discount: 12 },

            // TOYS & GAMES
            { id: 55, title: 'LEGO Set', price: 1999, description: 'LEGO building blocks set', category: 'toys', image: 'https://images.unsplash.com/photo-1594787318286-3d835c1cab83?w=300&h=300&fit=crop', rating: { rate: 4.7, count: 234 }, inStock: true, discount: 15 },
            { id: 56, title: 'Board Game', price: 899, description: 'Family board game', category: 'toys', image: 'https://images.unsplash.com/photo-1594787318286-3d835c1cab83?w=300&h=300&fit=crop', rating: { rate: 4.5, count: 178 }, inStock: true, discount: 10 },

            // FURNITURE
            { id: 57, title: 'Office Chair', price: 5999, description: 'Ergonomic office chair', category: 'furniture', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300&h=300&fit=crop', rating: { rate: 4.4, count: 289 }, inStock: true, discount: 15 },
            { id: 58, title: 'Study Table', price: 7999, description: 'Wooden study table', category: 'furniture', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300&h=300&fit=crop', rating: { rate: 4.5, count: 145 }, inStock: true, discount: 10 },

            // JEWELRY
            { id: 59, title: 'Gold Necklace', price: 12999, description: 'Elegant 18k gold necklace', category: 'jewelry', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=300&h=300&fit=crop', rating: { rate: 4.8, count: 87 }, inStock: true, discount: 0 },
            { id: 60, title: 'Silver Bracelet', price: 2999, description: 'Pure silver bracelet', category: 'jewelry', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=300&h=300&fit=crop', rating: { rate: 4.6, count: 123 }, inStock: true, discount: 5 }
        ];
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = API;
}
