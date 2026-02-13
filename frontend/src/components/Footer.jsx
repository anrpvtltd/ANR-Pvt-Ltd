import React, { useState } from 'react';
import './Footer.css';
import { subscribeNewsletter } from '../services/api.service';

const Footer = () => {
    const [email, setEmail] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null);

    const handleNewsletterSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus(null);

        try {
            const response = await subscribeNewsletter(email);
            console.log('✅ Newsletter subscription:', response);
            setSubmitStatus('success');
            setEmail(''); // Clear input

            // Clear message after 5 seconds
            setTimeout(() => setSubmitStatus(null), 5000);
        } catch (error) {
            console.error('❌ Newsletter subscription error:', error);
            setSubmitStatus('error');
        } finally {
            setIsSubmitting(false);
        }
    };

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

                        {submitStatus === 'success' && (
                            <div style={{
                                padding: '8px',
                                background: 'rgba(34, 197, 94, 0.1)',
                                border: '1px solid rgba(34, 197, 94, 0.3)',
                                borderRadius: '6px',
                                color: '#22c55e',
                                marginBottom: '10px',
                                fontSize: '14px'
                            }}>
                                ✅ Subscribed successfully!
                            </div>
                        )}

                        {submitStatus === 'error' && (
                            <div style={{
                                padding: '8px',
                                background: 'rgba(239, 68, 68, 0.1)',
                                border: '1px solid rgba(239, 68, 68, 0.3)',
                                borderRadius: '6px',
                                color: '#ef4444',
                                marginBottom: '10px',
                                fontSize: '14px'
                            }}>
                                ❌ Failed. Please try again.
                            </div>
                        )}

                        <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
                            <input
                                type="email"
                                placeholder="Your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                disabled={isSubmitting}
                            />
                            <button
                                type="submit"
                                className="btn-icon"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? '...' : '→'}
                            </button>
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
