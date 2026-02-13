import React, { useState } from 'react';
import './Portfolio.css';

const projects = [
    {
        id: 1,
        title: 'FinTech Banking App',
        category: 'Mobile Application',
        description: 'A secure mobile banking solution with real-time transactions, advanced analytics, and biometric authentication.',
        technologies: ['React Native', 'Node.js', 'MongoDB', 'AWS'],
        gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        icon: '🏦'
    },
    {
        id: 2,
        title: 'E-Commerce Platform',
        category: 'Web Application',
        description: 'Scalable multi-vendor marketplace with AI-powered recommendations and advanced inventory management.',
        technologies: ['React', 'Express', 'PostgreSQL', 'Redis'],
        gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        icon: '🛒'
    },
    {
        id: 3,
        title: 'Healthcare Management System',
        category: 'Enterprise Software',
        description: 'HIPAA-compliant platform for patient records, appointment scheduling, and telemedicine integration.',
        technologies: ['Angular', 'Spring Boot', 'MySQL', 'Docker'],
        gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        icon: '🏥'
    },
    {
        id: 4,
        title: 'AI Analytics Dashboard',
        category: 'Data Platform',
        description: 'Real-time business intelligence dashboard with machine learning insights and predictive analytics.',
        technologies: ['Python', 'TensorFlow', 'React', 'GraphQL'],
        gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
        icon: '📊'
    },
    {
        id: 5,
        title: 'Blockchain Supply Chain',
        category: 'Blockchain',
        description: 'Transparent supply chain tracking system built on Ethereum with smart contract automation.',
        technologies: ['Solidity', 'Web3.js', 'IPFS', 'Hardhat'],
        gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        icon: '🔗'
    },
    {
        id: 6,
        title: 'EdTech Learning Platform',
        category: 'Web Application',
        description: 'Interactive online learning platform with live classes, assessments, and progress tracking.',
        technologies: ['Next.js', 'Firebase', 'Stripe', 'WebRTC'],
        gradient: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
        icon: '🎓'
    },
    // New Blockchain Projects
    {
        id: 7,
        title: 'NFT Marketplace Platform',
        category: 'Blockchain',
        description: 'Decentralized marketplace for buying, selling, and minting NFTs with royalty management and gasless transactions.',
        technologies: ['Ethereum', 'React', 'Moralis', 'MetaMask'],
        gradient: 'linear-gradient(135deg, #ff9a56 0%, #ff6a88 100%)',
        icon: '🎨'
    },
    {
        id: 8,
        title: 'DeFi Lending Protocol',
        category: 'Blockchain',
        description: 'Peer-to-peer lending platform with smart contract-based collateral management and yield farming.',
        technologies: ['Solidity', 'Ethers.js', 'Chainlink', 'Polygon'],
        gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
        icon: '💰'
    },
    // New Enterprise Software Projects
    {
        id: 9,
        title: 'ERP System for Manufacturing',
        category: 'Enterprise Software',
        description: 'Comprehensive enterprise resource planning solution for inventory, production, and supply chain management.',
        technologies: ['SAP HANA', 'Java', 'Oracle DB', 'Kubernetes'],
        gradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
        icon: '🏭'
    },
    {
        id: 10,
        title: 'CRM for Sales Teams',
        category: 'Enterprise Software',
        description: 'Customer relationship management platform with pipeline tracking, email automation, and reporting.',
        technologies: ['Salesforce', 'Vue.js', 'PostgreSQL', 'Kafka'],
        gradient: 'linear-gradient(135deg, #ff6e7f 0%, #bfe9ff 100%)',
        icon: '📈'
    },
    // New Mobile Application Projects
    {
        id: 11,
        title: 'Food Delivery App',
        category: 'Mobile Application',
        description: 'Real-time food ordering and delivery app with GPS tracking, payment gateway, and restaurant management.',
        technologies: ['Flutter', 'Firebase', 'Google Maps', 'Razorpay'],
        gradient: 'linear-gradient(135deg, #f77062 0%, #fe5196 100%)',
        icon: '🍔'
    },
    {
        id: 12,
        title: 'Fitness & Nutrition Tracker',
        category: 'Mobile Application',
        description: 'Personalized workout plans, calorie tracking, and AI-powered nutrition recommendations.',
        technologies: ['React Native', 'TensorFlow Lite', 'HealthKit', 'Firebase'],
        gradient: 'linear-gradient(135deg, #8ec5fc 0%, #e0c3fc 100%)',
        icon: '💪'
    },
    // New Web Application Project
    {
        id: 13,
        title: 'SaaS Project Management Tool',
        category: 'Web Application',
        description: 'Collaborative project management platform with kanban boards, time tracking, and team communication.',
        technologies: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
        gradient: 'linear-gradient(135deg, #d299c2 0%, #fef9d7 100%)',
        icon: '📋'
    }
];

const Portfolio = () => {
    const [filter, setFilter] = useState('All');

    const categories = ['All', 'Web Application', 'Mobile Application', 'Enterprise Software', 'Blockchain'];

    const filteredProjects = filter === 'All'
        ? projects
        : projects.filter(project => project.category === filter);

    return (
        <section id="portfolio" className="portfolio-section section-padding">
            <div className="container">
                <div className="section-header">
                    <span className="section-badge">Featured Work</span>
                    <h2 className="section-title">
                        Our <span className="gradient-text">Portfolio</span>
                    </h2>
                    <p className="section-subtitle">
                        Explore some of our recent projects that showcase our expertise and commitment to excellence.
                    </p>
                </div>

                {/* Filter Buttons */}
                <div className="portfolio-filters">
                    {categories.map((category) => (
                        <button
                            key={category}
                            className={`filter-btn ${filter === category ? 'active' : ''}`}
                            onClick={() => setFilter(category)}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Projects Grid */}
                <div className="portfolio-grid">
                    {filteredProjects.map((project) => (
                        <div key={project.id} className="project-card glass-panel">
                            <div
                                className="project-image"
                                style={{ background: project.gradient }}
                            >
                                <div className="project-icon">{project.icon}</div>
                                <div className="project-overlay">
                                    <button className="view-btn">View Project →</button>
                                </div>
                            </div>
                            <div className="project-info">
                                <span className="project-category">{project.category}</span>
                                <h3>{project.title}</h3>
                                <p>{project.description}</p>
                                <div className="tech-stack">
                                    {project.technologies.map((tech, index) => (
                                        <span key={index} className="tech-tag">{tech}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
