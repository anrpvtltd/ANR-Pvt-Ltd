import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <section id="home" className="hero">
            <div className="hero-bg-glow"></div>
            <div className="container hero-container">
                <div className="hero-content animate-fade-in">
                    <span className="hero-badge">Welcome to ANR PVT LTD</span>
                    <h1 className="hero-title">
                        Building the <span className="gradient-text">Future</span> of <br />
                        Digital Technology
                    </h1>
                    <p className="hero-subtitle">
                        We craft premium software solutions that elevate your business.
                        From web development to enterprise systems, we are your trusted technology partner.
                    </p>
                    <div className="hero-buttons">
                        <a href="#services" className="btn btn-primary">Explore Services</a>
                        <a href="#contact" className="btn btn-outline">Contact Us</a>
                    </div>
                </div>
                <div className="hero-visual">
                    {/* Abstract visual representation */}
                    <div className="visual-circle circle-1"></div>
                    <div className="visual-circle circle-2"></div>
                    <div className="visual-card glass-panel">
                        <div className="card-icon">⚡</div>
                        <h3>Innovation</h3>
                        <p>Fast & Scalable</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
