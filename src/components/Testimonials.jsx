import React from 'react';
import './Testimonials.css';

const testimonials = [
    {
        id: 1,
        name: 'Rajesh Kumar',
        role: 'CEO, TechFlow India',
        quote: 'ANR Pvt Ltd transformed our digital presence. Their team delivered a robust platform that scaled with our users. Highly recommended!',
        image: 'https://ui-avatars.com/api/?name=Rajesh+Kumar&background=0D8ABC&color=fff'
    },
    {
        id: 2,
        name: 'Sarah Jenkins',
        role: 'Director, Creative Minds',
        quote: 'The attention to detail and design aesthetics is unmatched. They understood our brand vision perfectly and executed it flawlessly.',
        image: 'https://ui-avatars.com/api/?name=Sarah+Jenkins&background=random&color=fff'
    },
    {
        id: 3,
        name: 'Amit Patel',
        role: 'Founder, StartUp Hub',
        quote: 'Professional, timely, and technically sound. The best efficient software partner we have worked with in the last 5 years.',
        image: 'https://ui-avatars.com/api/?name=Amit+Patel&background=random&color=fff'
    }
];

const Testimonials = () => {
    return (
        <section className="testimonials-section section-padding">
            <div className="container">
                <div className="section-header">
                    <span className="section-badge">Testimonials</span>
                    <h2 className="section-title">
                        Trusted by <span className="gradient-text">Global Clients</span>
                    </h2>
                </div>

                <div className="testimonials-grid">
                    {testimonials.map((item) => (
                        <div key={item.id} className="testimonial-card glass-panel">
                            <div className="quote-icon">"</div>
                            <p className="testimonial-quote">{item.quote}</p>
                            <div className="testimonial-author">
                                <img src={item.image} alt={item.name} className="author-img" />
                                <div className="author-info">
                                    <h4>{item.name}</h4>
                                    <span>{item.role}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
