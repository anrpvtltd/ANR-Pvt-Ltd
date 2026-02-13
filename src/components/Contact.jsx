import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        details: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission logic here
        console.log('Form submitted:', formData);
        alert('Thank you! We will get back to you soon.');
    };

    return (
        <section id="contact" className="contact-section section-padding">
            <div className="container">
                <div className="section-header">
                    <span className="section-badge">Get Started</span>
                    <h2 className="section-title">
                        Ready to Start Your <span className="gradient-text">Project?</span>
                    </h2>
                    <p className="section-subtitle">
                        Contact us today for a free consultation. Let's discuss how we can help your business grow.
                    </p>
                </div>

                <div className="contact-wrapper glass-panel">
                    <div className="contact-info">
                        <h3>Contact Information</h3>
                        <p>Fill out the form or reach us directly.</p>

                        <div className="info-items">
                            <div className="info-item">
                                <span className="icon">📧</span>
                                <div className="details">
                                    <span className="label">Email Us</span>
                                    <a href="mailto:info@anr.com" className="value">info@anrpvtltd.com</a>
                                </div>
                            </div>
                            <div className="info-item">
                                <span className="icon">📱</span>
                                <div className="details">
                                    <span className="label">Call Us</span>
                                    <a href="tel:+911234567890" className="value">+91 123 456 7890</a>
                                </div>
                            </div>
                            <div className="info-item">
                                <span className="icon">📍</span>
                                <div className="details">
                                    <span className="label">Visit Us</span>
                                    <span className="value">123 Tech Park, Innovation City, India</span>
                                </div>
                            </div>
                        </div>

                        <div className="social-links">
                            <a href="#" className="social-icon">Li</a>
                            <a href="#" className="social-icon">Tw</a>
                            <a href="#" className="social-icon">In</a>
                            <a href="#" className="social-icon">Fb</a>
                        </div>
                    </div>

                    <form className="contact-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="name">Your Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                placeholder="John Doe"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">Email Address</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                placeholder="john@example.com"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="details">Project Details</label>
                            <textarea
                                id="details"
                                name="details"
                                rows="4"
                                placeholder="Tell us about your project..."
                                value={formData.details}
                                onChange={handleChange}
                                required
                            ></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary submit-btn">
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
