/**
 * User Menu Module - Handles user menu and authentication UI
 */

const UserMenu = {
    /**
     * Initialize user menu
     */
    init() {
        this.setupEventListeners();
        this.updateUserMenu();
    },

    /**
     * Setup event listeners
     */
    setupEventListeners() {
        const userMenuBtn = document.getElementById('userMenuBtn');
        const userMenu = document.querySelector('.user-menu');
        const logoutLink = document.getElementById('logoutLink');

        if (userMenuBtn) {
            userMenuBtn.addEventListener('click', () => {
                userMenu.classList.toggle('active');
            });
        }

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (userMenu && !userMenu.contains(e.target) && e.target !== userMenuBtn) {
                userMenu.classList.remove('active');
            }
        });

        // Logout
        if (logoutLink) {
            logoutLink.addEventListener('click', (e) => {
                e.preventDefault();
                Auth.logout();
            });
        }
    },

    /**
     * Update user menu based on login status
     */
    updateUserMenu() {
        const session = Auth.getSession();
        const userInfo = document.getElementById('userInfo');
        const authLink = document.getElementById('authLink');
        const logoutLink = document.getElementById('logoutLink');

        if (session) {
            // User is logged in
            document.getElementById('userName').textContent = session.name;
            document.getElementById('userEmail').textContent = session.email;
            userInfo.style.display = 'block';
            authLink.style.display = 'none';
            logoutLink.style.display = 'flex';
        } else {
            // User is not logged in
            userInfo.style.display = 'none';
            authLink.style.display = 'flex';
            logoutLink.style.display = 'none';
        }
    }
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    UserMenu.init();
});
