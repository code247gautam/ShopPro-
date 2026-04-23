// Global Footer Component
const FooterComponent = {
    html: `
        <footer class="footer">
            <div class="container">
                <div class="footer-top">
                    <div class="footer-section">
                        <h3>About ModernBiz</h3>
                        <div class="section-underline"></div>
                        <p>We create innovative solutions that transform your business and drive growth in the digital age.</p>
                    </div>
                    
                    <div class="footer-section">
                        <h3>Quick Links</h3>
                        <div class="section-underline"></div>
                        <ul class="footer-links">
                            <li><a href="index.html">Home</a></li>
                            <li><a href="about.html">About Us</a></li>
                            <li><a href="careers.html">Careers</a></li>
                            <li><a href="contact.html">Contact</a></li>
                        </ul>
                    </div>
                    
                    <div class="footer-section">
                        <h3>Contact Info</h3>
                        <div class="section-underline"></div>
                        <ul class="footer-contact">
                            <li><i class="fas fa-map-marker-alt"></i> <span>IT Park Darbhanga, amnagar, Bahadurpur, Chintamanpur, Bihar 846002</span></li>
                            <li><i class="fas fa-phone"></i> <span>Toll Free: 1-800-123-4567</span></li>
                            <li><i class="fas fa-envelope"></i> <span>info@modernbiz.com</span></li>
                        </ul>
                        <div class="footer-map-small">
                            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3583.064194639826!2d85.90393587519492!3d26.09682307714294!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39edb90049204339%3A0x87cad9ec5a34d90!2sIT%20PARK%20DARBHANGA!5e0!3m2!1sen!2sin!4v1773698279739!5m2!1sen!2sin" width="240" height="150" style="border:0;border-radius:8px;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
                        </div>
                    </div>
                </div>

                <div class="footer-middle">
                    <div class="footer-section">
                        <h3>Follow Us</h3>
                        <div class="section-underline"></div>
                        <div class="social-links">      
                            <a href="https://facebook.com/yourpage" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
                            <a href="https://twitter.com/yourhandle" aria-label="Twitter"><i class="fab fa-twitter"></i></a>
                            <a href="https://instagram.com/yourhandle" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
                            <a href="https://linkedin.com/in/gautam-kumar-296110268" aria-label="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
                            <a href="https://youtube.com/@itgreens9237" aria-label="YouTube"><i class="fab fa-youtube"></i></a>
                            <a href="https://pinterest.com/yourhandle" aria-label="Pinterest"><i class="fab fa-pinterest"></i></a>
                            <a href="https://github.com/code247gautam" aria-label="GitHub"><i class="fab fa-github"></i></a>
                            <a href="https://wa.me/91123456789" aria-label="WhatsApp"><i class="fab fa-whatsapp"></i></a>
                            <a href="https://snapchat.com/@golugoli5" aria-label="Snapchat"><i class="fab fa-snapchat-ghost"></i></a>
                            <a href="https://telegram.me/yourhandle" aria-label="Telegram"><i class="fab fa-telegram-plane"></i></a>
                        </div>
                    </div>
                </div>
                
                <div class="footer-bottom">
                    <p>&copy; 2024 ModernBiz. All rights reserved.</p>
                </div>
            </div>
        </footer>
    `,

    init() {
        this.injectFooter();
    },

    injectFooter() {
        // Create a temporary container to hold the footer HTML
        const footerContainer = document.createElement('div');
        footerContainer.innerHTML = this.html;
        
        // Append footer to the end of body
        document.body.appendChild(footerContainer.firstElementChild);
    }
};

// Initialize footer when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    FooterComponent.init();
});
