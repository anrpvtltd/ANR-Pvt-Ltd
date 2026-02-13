import React from 'react';
import './Process.css';

const steps = [
    {
        number: '01',
        title: 'Discovery',
        description: 'We dive deep into your business goals, requirements, and challenges to build a solid foundation.',
        icon: '🔍'
    },
    {
        number: '02',
        title: 'Strategy & Design',
        description: 'Our team crafts a roadmap and creates stunning, user-centric designs prototypes.',
        icon: '🎨'
    },
    {
        number: '03',
        title: 'Development',
        description: 'We code your solution using cutting-edge technologies, ensuring scalability and security.',
        icon: '⚙️'
    },
    {
        number: '04',
        title: 'Launch & Scale',
        description: 'We deploy your product and provide ongoing support to help you grow and evolve.',
        icon: '🚀'
    }
];

const Process = () => {
    return (
        <section className="process-section section-padding">
            <div className="container">
                <div className="section-header">
                    <span className="section-badge">How We Work</span>
                    <h2 className="section-title">
                        Your Journey to <span className="gradient-text">Success</span>
                    </h2>
                    <p className="section-subtitle">
                        A transparent, agile workflow designed to deliver excellence at every step.
                    </p>
                </div>

                <div className="process-steps">
                    {steps.map((step, index) => (
                        <div key={index} className="process-step">
                            <div className="step-number">{step.number}</div>
                            <div className="step-content glass-panel">
                                <div className="step-icon">{step.icon}</div>
                                <h3>{step.title}</h3>
                                <p>{step.description}</p>
                            </div>
                            {index < steps.length - 1 && <div className="step-connector"></div>}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Process;
