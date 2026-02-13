import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer slide-up">
            <div className="container">
                <div className="footer-top">
                    <div className="footer-brand">
                        <a href="#" className="logo">
                            ANR <span className="highlight">PVT LTD</span>
                        </a>
                        <p className="footer-desc">
                            We are a premium software solutions company dedicated to transforming businesses through innovative technology and design.
                        </p>
                    </div>

                    <div className="footer-links">
                        <div className="link-column">
                            <h4>Company</h4>
                            <a href="#about">About Us</a>
                            <a href="#services">Services</a>
                            <a href="#careers">Careers</a>
                            <a href="#contact">Contact</a>
                        </div>
                        <div className="link-column">
                            <h4>Services</h4>
                            <a href="#services">Web Development</a>
                            <a href="#services">App Development</a>
                            <a href="#services">Cloud Solutions</a>
                            <a href="#services">Consulting</a>
                        </div>
                        <div className="link-column">
                            <h4>Legal</h4>
                            <a href="#">Privacy Policy</a>
                            <a href="#">Terms of Service</a>
                            <a href="#">Cookie Policy</a>
                        </div>
                    </div>

                    <div className="footer-newsletter">
                        <h4>Subscribe</h4>
                        <p>Get the latest news and updates.</p>
                        <form className="newsletter-form">
                            <input type="email" placeholder="Your email" />
                            <button type="submit" className="btn-icon">→</button>
                        </form>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} ANR Pvt Ltd. All rights reserved.</p>
                    <div className="social-row">
                        <a href="#">LinkedIn</a>
                        <a href="#">Twitter</a>
                        <a href="#">Instagram</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
