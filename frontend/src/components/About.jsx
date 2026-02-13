import React from 'react';
import './About.css';

const About = () => {
    return (
        <section id="about" className="about-section section-padding">
            <div className="container about-container">
                <div className="about-visual">
                    <div className="about-image-wrapper">
                        <div className="code-block glass-panel">
                            <div className="code-header">
                                <span className="dot red"></span>
                                <span className="dot yellow"></span>
                                <span className="dot green"></span>
                            </div>
                            <pre>
                                <code>
                                    <span className="keyword">const</span> <span className="function">innovate</span> = () ={'>'} {'{'}
                                    {'\n'}  <span className="keyword">return</span> <span className="string">"Excellence"</span>;
                                    {'\n'}
                                    {'}'};
                                </code>
                            </pre>
                        </div>
                        <div className="stats-card glass-panel floating">
                            <h4>10+ Years</h4>
                            <p>of Innovation</p>
                        </div>
                    </div>
                </div>

                <div className="about-content">
                    <span className="section-badge">About Us</span>
                    <h2 className="section-title">
                        We Are More Than Just A <span className="gradient-text">Tech Company</span>
                    </h2>
                    <p className="about-description">
                        At ANR PVT LTD, we believe technology is the catalyst for change.
                        Founded on the principles of innovation and integrity, we have helped hundreds of global
                        businesses transform their digital landscape.
                    </p>

                    <div className="features-list">
                        <div className="feature-item">
                            <div className="feature-icon">🚀</div>
                            <div className="feature-text">
                                <h3>Agile Methodology</h3>
                                <p>Flexible and iterative approach to ensure rapid delivery.</p>
                            </div>
                        </div>
                        <div className="feature-item">
                            <div className="feature-icon">💎</div>
                            <div className="feature-text">
                                <h3>Premium Quality</h3>
                                <p>Zero compromise on code quality and performance.</p>
                            </div>
                        </div>
                        <div className="feature-item">
                            <div className="feature-icon">🤝</div>
                            <div className="feature-text">
                                <h3>Client-Centric</h3>
                                <p>Your success is our primary metric for performance.</p>
                            </div>
                        </div>
                    </div>

                    <a href="#contact" className="btn btn-primary">Meet Our Team</a>
                </div>
            </div>
        </section>
    );
};

export default About;
