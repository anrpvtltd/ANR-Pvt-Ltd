import React from 'react';
import './Services.css';

const servicesData = [
    {
        id: 1,
        title: 'Custom Software Development',
        description: 'Tailor-made software solutions designed to meet your specific business requirements and workflow challenges.',
        icon: '💻', // You could use an icon library like react-icons later, using emojis for now as placeholders
    },
    {
        id: 2,
        title: 'Mobile App Development',
        description: 'Native and cross-platform mobile applications that provide seamless user experiences on iOS and Android.',
        icon: '📱',
    },
    {
        id: 3,
        title: 'Cloud Solutions',
        description: 'Scalable cloud infrastructure design, migration, and management to ensure flexibility and security.',
        icon: '☁️',
    },
    {
        id: 4,
        title: 'AI & Machine Learning',
        description: 'Intelligent algorithms and predictive models to automate processes and gain data-driven insights.',
        icon: '🤖',
    },
    {
        id: 5,
        title: 'Cybersecurity & VAPT',
        description: 'Comprehensive vulnerability assessments, penetration testing, and security audits to protect your assets.',
        icon: '🛡️',
    },
    {
        id: 6,
        title: 'Digital Forensics',
        description: 'In-depth investigation and recovery of digital evidence to handle security incidents and fraud.',
        icon: '🔍',
    },
    {
        id: 7,
        title: 'IT Consulting & Audit',
        description: 'Strategic technology planning and compliance audits (ISO, GDPR) to ensure operational excellence.',
        icon: '📊',
    },
    {
        id: 8,
        title: 'Blockchain Solutions',
        description: 'Secure, decentralized ledger technologies for transparent and tamper-proof business transactions.',
        icon: '🔗',
    }
];

const Services = () => {
    return (
        <section id="services" className="services-section section-padding">
            <div className="container">
                <div className="section-header">
                    <span className="section-badge">Our Expertise</span>
                    <h2 className="section-title">
                        Solutions We <span className="gradient-text">Deliver</span>
                    </h2>
                    <p className="section-subtitle">
                        We leverage cutting-edge technologies to build scalable, secure, and efficient solutions for modern businesses.
                    </p>
                </div>

                <div className="services-grid">
                    {servicesData.map((service) => (
                        <div
                            key={service.id}
                            className="service-card glass-panel"
                            onMouseMove={(e) => {
                                const card = e.currentTarget;
                                const rect = card.getBoundingClientRect();
                                const x = e.clientX - rect.left;
                                const y = e.clientY - rect.top;
                                card.style.setProperty('--mouse-x', `${x}px`);
                                card.style.setProperty('--mouse-y', `${y}px`);
                            }}
                        >
                            <div className="service-icon-wrapper">
                                <span className="service-icon">{service.icon}</span>
                            </div>
                            <h3 className="service-title">{service.title}</h3>
                            <p className="service-description">{service.description}</p>
                            <a href="#contact" className="service-link">Learn More &rarr;</a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
