/**
 * PRODUCT DATA WITH LOCAL IMAGE PATHS
 * 
 * ⚠️ IMAGE UPDATE INSTRUCTIONS:
 * 1. Add your product images to: assets/products/category-name/
 * 2. Replace the image URLs below with local paths
 * 3. Example: './assets/products/mobiles/iphone-15.jpg'
 * 4. Keep fallback URLs for backup (onerror will use them)
 * 5. Recommended image size: 300px × 300px
 * 
 * CATEGORY FOLDERS TO CREATE:
 * - assets/products/mobiles/
 * - assets/products/laptops/
 * - assets/products/tvs/
 * - assets/products/cameras/
 * - assets/products/electronics/
 * - assets/products/fashion/
 * - assets/products/groceries/
 * - assets/products/stationery/
 * - assets/products/home/
 * - assets/products/beauty/
 * - assets/products/sports/
 * - assets/products/books/
 * - assets/products/toys/
 * - assets/products/furniture/
 * - assets/products/jewelry/
 */

const PRODUCTS_DATA = [
    // MOBILES - UPDATE IMAGES: assets/products/mobiles/
    { id: 1, title: 'iPhone 15 Pro', price: 129999, description: 'Latest Apple smartphone with A17 Pro chip', category: 'mobiles', image: './assets/products/mobiles/iphone-15.jpg', rating: { rate: 4.8, count: 245 }, inStock: true, discount: 5 },
    { id: 2, title: 'Samsung Galaxy S24', price: 79999, description: 'Flagship Android phone with 200MP camera', category: 'mobiles', image: './assets/products/mobiles/samsung-s24.jpg', rating: { rate: 4.7, count: 312 }, inStock: true, discount: 8 },
    { id: 3, title: 'OnePlus 12', price: 64999, description: 'Fast charging flagship killer', category: 'mobiles', image: './assets/products/mobiles/oneplus-12.jpg', rating: { rate: 4.6, count: 189 }, inStock: true, discount: 10 },
    { id: 4, title: 'Xiaomi 14', price: 54999, description: 'Budget flagship with great camera', category: 'mobiles', image: './assets/products/mobiles/xiaomi-14.jpg', rating: { rate: 4.5, count: 267 }, inStock: true, discount: 12 },
    { id: 5, title: 'Realme 12 Pro', price: 24999, description: 'Mid-range phone with 50MP camera', category: 'mobiles', image: './assets/products/mobiles/realme-12.jpg', rating: { rate: 4.4, count: 156 }, inStock: true, discount: 15 },

    // LAPTOPS - UPDATE IMAGES: assets/products/laptops/
    { id: 6, title: 'MacBook Pro 16"', price: 239999, description: 'M3 Max chip with 36GB RAM', category: 'laptops', image: './assets/products/laptops/macbook-pro.jpg', rating: { rate: 4.9, count: 178 }, inStock: true, discount: 0 },
    { id: 7, title: 'Dell XPS 15', price: 149999, description: 'Intel i7 with RTX 4060', category: 'laptops', image: './assets/products/laptops/dell-xps.jpg', rating: { rate: 4.7, count: 234 }, inStock: true, discount: 8 },
    { id: 8, title: 'HP Pavilion 15', price: 54999, description: 'Intel i5 with 8GB RAM', category: 'laptops', image: './assets/products/laptops/hp-pavilion.jpg', rating: { rate: 4.3, count: 145 }, inStock: true, discount: 12 },
    { id: 9, title: 'Lenovo ThinkPad', price: 89999, description: 'Business laptop with 16GB RAM', category: 'laptops', image: './assets/products/laptops/lenovo-thinkpad.jpg', rating: { rate: 4.6, count: 198 }, inStock: true, discount: 10 },
    { id: 10, title: 'ASUS VivoBook', price: 44999, description: 'Lightweight laptop for students', category: 'laptops', image: './assets/products/laptops/asus-vivobook.jpg', rating: { rate: 4.4, count: 167 }, inStock: true, discount: 15 },

    // TVS - UPDATE IMAGES: assets/products/tvs/
    { id: 11, title: 'Samsung 55" 4K Smart TV', price: 49999, description: '4K UHD with HDR10+', category: 'tvs', image: './assets/products/tvs/samsung-55.jpg', rating: { rate: 4.6, count: 289 }, inStock: true, discount: 20 },
    { id: 12, title: 'LG 65" OLED TV', price: 129999, description: 'Premium OLED display', category: 'tvs', image: './assets/products/tvs/lg-oled-65.jpg', rating: { rate: 4.8, count: 156 }, inStock: true, discount: 10 },
    { id: 13, title: 'Sony 43" Full HD TV', price: 29999, description: 'Full HD with Dolby Atmos', category: 'tvs', image: './assets/products/tvs/sony-43.jpg', rating: { rate: 4.5, count: 234 }, inStock: true, discount: 15 },
    { id: 14, title: 'Mi 50" 4K Smart TV', price: 34999, description: 'Budget 4K with smart features', category: 'tvs', image: './assets/products/tvs/mi-50.jpg', rating: { rate: 4.4, count: 312 }, inStock: true, discount: 25 },

    // CAMERAS - UPDATE IMAGES: assets/products/cameras/
    { id: 15, title: 'Canon EOS R5', price: 379999, description: 'Professional mirrorless camera', category: 'cameras', image: './assets/products/cameras/canon-eos-r5.jpg', rating: { rate: 4.8, count: 89 }, inStock: true, discount: 5 },
    { id: 16, title: 'Sony A6700', price: 189999, description: 'Compact mirrorless with 26MP', category: 'cameras', image: './assets/products/cameras/sony-a6700.jpg', rating: { rate: 4.7, count: 123 }, inStock: true, discount: 8 },
    { id: 17, title: 'Nikon D850', price: 249999, description: 'Professional DSLR camera', category: 'cameras', image: './assets/products/cameras/nikon-d850.jpg', rating: { rate: 4.6, count: 98 }, inStock: true, discount: 10 },
    { id: 18, title: 'GoPro Hero 12', price: 44999, description: 'Action camera with 5.3K video', category: 'cameras', image: './assets/products/cameras/gopro-hero12.jpg', rating: { rate: 4.5, count: 267 }, inStock: true, discount: 12 },

    // ELECTRONICS - UPDATE IMAGES: assets/products/electronics/
    { id: 19, title: 'Wireless Headphones', price: 5999, description: 'Premium headphones with noise cancellation', category: 'electronics', image: './assets/products/electronics/headphones.jpg', rating: { rate: 4.5, count: 128 }, inStock: true, discount: 15 },
    { id: 20, title: 'Smart Watch', price: 14999, description: 'Advanced fitness tracking smartwatch', category: 'electronics', image: './assets/products/electronics/smartwatch.jpg', rating: { rate: 4.2, count: 95 }, inStock: true, discount: 10 },
    { id: 21, title: 'Bluetooth Speaker', price: 3999, description: 'Portable speaker with 12-hour battery', category: 'electronics', image: './assets/products/electronics/speaker.jpg', rating: { rate: 4.4, count: 234 }, inStock: true, discount: 20 },
    { id: 22, title: 'USB-C Charger', price: 1299, description: '65W fast charging adapter', category: 'electronics', image: './assets/products/electronics/charger.jpg', rating: { rate: 4.6, count: 456 }, inStock: true, discount: 10 },

    // FASHION - UPDATE IMAGES: assets/products/fashion/
    { id: 23, title: 'Casual T-Shirt', price: 499, description: 'Comfortable cotton t-shirt', category: 'fashion', image: './assets/products/fashion/tshirt.jpg', rating: { rate: 4.0, count: 156 }, inStock: true, discount: 20 },
    { id: 24, title: 'Running Shoes', price: 3999, description: 'Professional running shoes with cushioning', category: 'fashion', image: './assets/products/fashion/shoes.jpg', rating: { rate: 4.6, count: 203 }, inStock: true, discount: 25 },
    { id: 25, title: 'Formal Shirt', price: 1299, description: 'Premium cotton formal shirt', category: 'fashion', image: './assets/products/fashion/formal-shirt.jpg', rating: { rate: 4.3, count: 178 }, inStock: true, discount: 15 },
    { id: 26, title: 'Denim Jeans', price: 1999, description: 'Slim fit denim jeans', category: 'fashion', image: './assets/products/fashion/jeans.jpg', rating: { rate: 4.4, count: 267 }, inStock: true, discount: 18 },
    { id: 27, title: 'Winter Jacket', price: 4999, description: 'Warm winter jacket', category: 'fashion', image: './assets/products/fashion/jacket.jpg', rating: { rate: 4.5, count: 145 }, inStock: true, discount: 20 },
    { id: 28, title: 'Summer Dress', price: 1999, description: 'Light and breezy summer dress', category: 'fashion', image: './assets/products/fashion/dress.jpg', rating: { rate: 4.3, count: 142 }, inStock: true, discount: 30 },
    { id: 29, title: 'Saree', price: 2999, description: 'Traditional silk saree', category: 'fashion', image: './assets/products/fashion/saree.jpg', rating: { rate: 4.6, count: 189 }, inStock: true, discount: 15 },
    { id: 30, title: 'Kurti', price: 899, description: 'Casual cotton kurti', category: 'fashion', image: './assets/products/fashion/kurti.jpg', rating: { rate: 4.4, count: 234 }, inStock: true, discount: 20 },
    { id: 31, title: 'Lehenga', price: 4999, description: 'Festive lehenga choli', category: 'fashion', image: './assets/products/fashion/lehenga.jpg', rating: { rate: 4.7, count: 156 }, inStock: true, discount: 10 },

    // GROCERIES - UPDATE IMAGES: assets/products/groceries/
    { id: 32, title: 'Basmati Rice 5kg', price: 599, description: 'Premium basmati rice', category: 'groceries', image: './assets/products/groceries/rice.jpg', rating: { rate: 4.5, count: 567 }, inStock: true, discount: 5 },
    { id: 33, title: 'Sunflower Oil 1L', price: 199, description: 'Pure sunflower cooking oil', category: 'groceries', image: './assets/products/groceries/oil.jpg', rating: { rate: 4.4, count: 423 }, inStock: true, discount: 8 },
    { id: 34, title: 'Atta Flour 5kg', price: 349, description: 'Whole wheat flour', category: 'groceries', image: './assets/products/groceries/atta.jpg', rating: { rate: 4.6, count: 312 }, inStock: true, discount: 10 },
    { id: 35, title: 'Sugar 1kg', price: 49, description: 'White sugar', category: 'groceries', image: './assets/products/groceries/sugar.jpg', rating: { rate: 4.3, count: 234 }, inStock: true, discount: 5 },
    { id: 36, title: 'Tea Leaves 500g', price: 299, description: 'Premium black tea', category: 'groceries', image: './assets/products/groceries/tea.jpg', rating: { rate: 4.5, count: 289 }, inStock: true, discount: 12 },
    { id: 37, title: 'Coffee Powder 250g', price: 399, description: 'Instant coffee powder', category: 'groceries', image: './assets/products/groceries/coffee.jpg', rating: { rate: 4.4, count: 178 }, inStock: true, discount: 15 },

    // STATIONERY - UPDATE IMAGES: assets/products/stationery/
    { id: 38, title: 'Notebook Set', price: 299, description: 'Pack of 3 notebooks', category: 'stationery', image: './assets/products/stationery/notebook.jpg', rating: { rate: 4.3, count: 234 }, inStock: true, discount: 10 },
    { id: 39, title: 'Pen Set', price: 199, description: 'Pack of 10 ballpoint pens', category: 'stationery', image: './assets/products/stationery/pen.jpg', rating: { rate: 4.4, count: 345 }, inStock: true, discount: 15 },
    { id: 40, title: 'Pencil Box', price: 499, description: 'Wooden pencil box with 50 pencils', category: 'stationery', image: './assets/products/stationery/pencil-box.jpg', rating: { rate: 4.5, count: 189 }, inStock: true, discount: 20 },
    { id: 41, title: 'A4 Paper Ream', price: 349, description: '500 sheets A4 paper', category: 'stationery', image: './assets/products/stationery/paper.jpg', rating: { rate: 4.6, count: 267 }, inStock: true, discount: 8 },

    // HOME - UPDATE IMAGES: assets/products/home/
    { id: 42, title: 'Non-Stick Cookware Set', price: 2999, description: '5-piece non-stick cookware', category: 'home', image: './assets/products/home/cookware.jpg', rating: { rate: 4.5, count: 234 }, inStock: true, discount: 20 },
    { id: 43, title: 'Mixer Grinder', price: 3499, description: '750W mixer grinder', category: 'home', image: './assets/products/home/mixer.jpg', rating: { rate: 4.4, count: 178 }, inStock: true, discount: 15 },
    { id: 44, title: 'Microwave Oven', price: 8999, description: '25L microwave oven', category: 'home', image: './assets/products/home/microwave.jpg', rating: { rate: 4.6, count: 289 }, inStock: true, discount: 10 },
    { id: 45, title: 'Bed Sheet Set', price: 1299, description: 'Cotton bed sheet set', category: 'home', image: './assets/products/home/bedsheet.jpg', rating: { rate: 4.3, count: 145 }, inStock: true, discount: 25 },

    // BEAUTY - UPDATE IMAGES: assets/products/beauty/
    { id: 46, title: 'Face Wash', price: 299, description: 'Gentle face wash for all skin types', category: 'beauty', image: './assets/products/beauty/facewash.jpg', rating: { rate: 4.4, count: 456 }, inStock: true, discount: 10 },
    { id: 47, title: 'Moisturizer Cream', price: 599, description: 'Hydrating moisturizer', category: 'beauty', image: './assets/products/beauty/moisturizer.jpg', rating: { rate: 4.5, count: 312 }, inStock: true, discount: 15 },
    { id: 48, title: 'Shampoo', price: 399, description: 'Hair shampoo for all hair types', category: 'beauty', image: './assets/products/beauty/shampoo.jpg', rating: { rate: 4.3, count: 234 }, inStock: true, discount: 12 },

    // SPORTS - UPDATE IMAGES: assets/products/sports/
    { id: 49, title: 'Yoga Mat', price: 799, description: 'Non-slip yoga mat', category: 'sports', image: './assets/products/sports/yoga-mat.jpg', rating: { rate: 4.4, count: 189 }, inStock: true, discount: 15 },
    { id: 50, title: 'Dumbbells Set', price: 2999, description: '20kg dumbbell set', category: 'sports', image: './assets/products/sports/dumbbells.jpg', rating: { rate: 4.6, count: 267 }, inStock: true, discount: 10 },
    { id: 51, title: 'Cricket Bat', price: 1999, description: 'Professional cricket bat', category: 'sports', image: './assets/products/sports/cricket-bat.jpg', rating: { rate: 4.5, count: 145 }, inStock: true, discount: 20 },

    // BOOKS - UPDATE IMAGES: assets/products/books/
    { id: 52, title: 'The Alchemist', price: 299, description: 'Paulo Coelho bestseller', category: 'books', image: './assets/products/books/alchemist.jpg', rating: { rate: 4.7, count: 567 }, inStock: true, discount: 10 },
    { id: 53, title: 'Atomic Habits', price: 399, description: 'James Clear self-help book', category: 'books', image: './assets/products/books/atomic-habits.jpg', rating: { rate: 4.8, count: 423 }, inStock: true, discount: 15 },
    { id: 54, title: 'Sapiens', price: 599, description: 'Yuval Noah Harari history book', category: 'books', image: './assets/products/books/sapiens.jpg', rating: { rate: 4.6, count: 312 }, inStock: true, discount: 12 },

    // TOYS - UPDATE IMAGES: assets/products/toys/
    { id: 55, title: 'LEGO Set', price: 1999, description: 'LEGO building blocks set', category: 'toys', image: './assets/products/toys/lego.jpg', rating: { rate: 4.7, count: 234 }, inStock: true, discount: 15 },
    { id: 56, title: 'Board Game', price: 899, description: 'Family board game', category: 'toys', image: './assets/products/toys/board-game.jpg', rating: { rate: 4.5, count: 178 }, inStock: true, discount: 10 },

    // FURNITURE - UPDATE IMAGES: assets/products/furniture/
    { id: 57, title: 'Office Chair', price: 5999, description: 'Ergonomic office chair', category: 'furniture', image: './assets/products/furniture/office-chair.jpg', rating: { rate: 4.4, count: 289 }, inStock: true, discount: 15 },
    { id: 58, title: 'Study Table', price: 7999, description: 'Wooden study table', category: 'furniture', image: './assets/products/furniture/study-table.jpg', rating: { rate: 4.5, count: 145 }, inStock: true, discount: 10 },

    // JEWELRY - UPDATE IMAGES: assets/products/jewelry/
    { id: 59, title: 'Gold Necklace', price: 12999, description: 'Elegant 18k gold necklace', category: 'jewelry', image: './assets/products/jewelry/necklace.jpg', rating: { rate: 4.8, count: 87 }, inStock: true, discount: 0 },
    { id: 60, title: 'Silver Bracelet', price: 2999, description: 'Pure silver bracelet', category: 'jewelry', image: './assets/products/jewelry/bracelet.jpg', rating: { rate: 4.6, count: 123 }, inStock: true, discount: 5 }
];
