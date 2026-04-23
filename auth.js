/**
 * Authentication Module - Handles user login, registration, and session management
 */

const Auth = {
    STORAGE_KEY: 'user_session',
    USERS_KEY: 'registered_users',

    /**
     * Initialize authentication
     */
    init() {
        this.setupEventListeners();
        this.loadDarkModePreference();
        this.checkSession();
    },

    /**
     * Setup event listeners
     */
    setupEventListeners() {
        // Form switches
        document.getElementById('switchToRegister').addEventListener('click', (e) => {
            e.preventDefault();
            this.switchToRegister();
        });

        document.getElementById('switchToLogin').addEventListener('click', (e) => {
            e.preventDefault();
            this.switchToLogin();
        });

        document.getElementById('infoRegisterBtn').addEventListener('click', (e) => {
            e.preventDefault();
            this.switchToRegister();
        });

        document.getElementById('infoLoginBtn').addEventListener('click', (e) => {
            e.preventDefault();
            this.switchToLogin();
        });

        // Form submissions
        document.getElementById('loginForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });

        document.getElementById('registerForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleRegister();
        });

        // Theme toggle
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                this.toggleDarkMode();
            });
        }
    },

    /**
     * Switch to register form
     */
    switchToRegister() {
        document.getElementById('loginSection').classList.add('hidden-form');
        document.getElementById('registerSection').classList.remove('hidden-form');
        document.getElementById('loginInfo').classList.add('hidden-form');
        document.getElementById('registerInfo').classList.remove('hidden-form');
    },

    /**
     * Switch to login form
     */
    switchToLogin() {
        document.getElementById('registerSection').classList.add('hidden-form');
        document.getElementById('loginSection').classList.remove('hidden-form');
        document.getElementById('registerInfo').classList.add('hidden-form');
        document.getElementById('loginInfo').classList.remove('hidden-form');
    },

    /**
     * Validate email format
     */
    validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    },

    /**
     * Validate password strength
     */
    validatePassword(password) {
        return password.length >= 8;
    },

    /**
     * Handle login
     */
    handleLogin() {
        const email = document.getElementById('loginEmail').value.trim();
        const password = document.getElementById('loginPassword').value;
        const rememberMe = document.getElementById('rememberMe').checked;

        // Clear previous errors
        this.clearErrors('loginForm');

        // Validation
        if (!email) {
            this.showError('loginEmail', 'Email is required');
            return;
        }

        if (!this.validateEmail(email)) {
            this.showError('loginEmail', 'Please enter a valid email');
            return;
        }

        if (!password) {
            this.showError('loginPassword', 'Password is required');
            return;
        }

        // Check credentials
        const users = this.getRegisteredUsers();
        const user = users.find(u => u.email === email);

        if (!user) {
            this.showError('loginEmail', 'Email not found');
            return;
        }

        if (user.password !== password) {
            this.showError('loginPassword', 'Incorrect password');
            return;
        }

        // Login successful
        this.createSession(user, rememberMe);
        this.showToast('Login successful! Redirecting...');

        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    },

    /**
     * Handle registration
     */
    handleRegister() {
        const name = document.getElementById('registerName').value.trim();
        const email = document.getElementById('registerEmail').value.trim();
        const password = document.getElementById('registerPassword').value;
        const confirmPassword = document.getElementById('registerConfirmPassword').value;
        const agreeTerms = document.getElementById('agreeTerms').checked;

        // Clear previous errors
        this.clearErrors('registerForm');

        // Validation
        if (!name) {
            this.showError('registerName', 'Full name is required');
            return;
        }

        if (!email) {
            this.showError('registerEmail', 'Email is required');
            return;
        }

        if (!this.validateEmail(email)) {
            this.showError('registerEmail', 'Please enter a valid email');
            return;
        }

        if (!password) {
            this.showError('registerPassword', 'Password is required');
            return;
        }

        if (!this.validatePassword(password)) {
            this.showError('registerPassword', 'Password must be at least 8 characters');
            return;
        }

        if (password !== confirmPassword) {
            this.showError('registerConfirmPassword', 'Passwords do not match');
            return;
        }

        if (!agreeTerms) {
            this.showError('agreeTerms', 'You must agree to terms and conditions');
            return;
        }

        // Check if email already exists
        const users = this.getRegisteredUsers();
        if (users.find(u => u.email === email)) {
            this.showError('registerEmail', 'Email already registered');
            return;
        }

        // Create new user
        const newUser = {
            id: Date.now(),
            name: name,
            email: email,
            password: password,
            createdAt: new Date().toISOString()
        };

        users.push(newUser);
        this.saveRegisteredUsers(users);

        // Auto login
        this.createSession(newUser, false);
        this.showToast('Account created successfully! Redirecting...');

        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    },

    /**
     * Create user session
     */
    createSession(user, rememberMe) {
        const session = {
            id: user.id,
            name: user.name,
            email: user.email,
            loginTime: new Date().toISOString(),
            rememberMe: rememberMe
        };

        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(session));
    },

    /**
     * Get current session
     */
    getSession() {
        try {
            const session = localStorage.getItem(this.STORAGE_KEY);
            return session ? JSON.parse(session) : null;
        } catch (error) {
            console.error('Error reading session:', error);
            return null;
        }
    },

    /**
     * Check if user is logged in
     */
    isLoggedIn() {
        return this.getSession() !== null;
    },

    /**
     * Logout user
     */
    logout() {
        localStorage.removeItem(this.STORAGE_KEY);
        window.location.href = 'auth.html';
    },

    /**
     * Check session on page load
     */
    checkSession() {
        const session = this.getSession();
        if (session) {
            // User is already logged in, redirect to home
            if (window.location.pathname.includes('auth.html')) {
                window.location.href = 'index.html';
            }
        }
    },

    /**
     * Get registered users
     */
    getRegisteredUsers() {
        try {
            const users = localStorage.getItem(this.USERS_KEY);
            return users ? JSON.parse(users) : [];
        } catch (error) {
            console.error('Error reading users:', error);
            return [];
        }
    },

    /**
     * Save registered users
     */
    saveRegisteredUsers(users) {
        try {
            localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
            return true;
        } catch (error) {
            console.error('Error saving users:', error);
            return false;
        }
    },

    /**
     * Show error message
     */
    showError(fieldId, message) {
        const field = document.getElementById(fieldId);
        if (field) {
            const formGroup = field.closest('.form-group');
            const errorMsg = formGroup.querySelector('.error-message');
            
            formGroup.classList.add('error');
            errorMsg.textContent = message;
            errorMsg.classList.add('show');
        }
    },

    /**
     * Clear all errors
     */
    clearErrors(formId) {
        const form = document.getElementById(formId);
        form.querySelectorAll('.form-group').forEach(group => {
            group.classList.remove('error');
            const errorMsg = group.querySelector('.error-message');
            if (errorMsg) {
                errorMsg.classList.remove('show');
                errorMsg.textContent = '';
            }
        });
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
    },

    /**
     * Load dark mode preference
     */
    loadDarkModePreference() {
        const isDarkMode = localStorage.getItem('darkMode') === 'true';
        if (isDarkMode) {
            document.body.classList.add('dark-mode');
            const themeToggle = document.getElementById('themeToggle');
            if (themeToggle) {
                themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            }
        }
    },

    /**
     * Toggle dark mode
     */
    toggleDarkMode() {
        document.body.classList.toggle('dark-mode');
        const isDarkMode = document.body.classList.contains('dark-mode');
        localStorage.setItem('darkMode', isDarkMode);

        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.innerHTML = isDarkMode ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
        }
    }
};

// Initialize auth when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    Auth.init();
});
