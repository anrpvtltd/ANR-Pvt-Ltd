import React, { useState } from 'react';
import './Careers.css';

const jobs = [
    {
        id: 1,
        title: 'Senior Full Stack Developer',
        type: 'Full-time',
        location: 'Remote',
        department: 'Engineering',
        description: 'We are looking for an experienced Full Stack Developer to lead our core product team. You will work with React, Node.js, and Cloud technologies.',
        requirements: ['5+ years exp', 'React & Node.js', 'AWS/Azure']
    },
    {
        id: 2,
        title: 'UI/UX Designer',
        type: 'Full-time',
        location: 'Hybrid',
        department: 'Design',
        description: 'Create intuitive and beautiful user experiences. You will collaborate closely with product managers and developers.',
        requirements: ['Portfolio required', 'Figma expert', 'User Research']
    },
    {
        id: 3,
        title: 'Project Manager',
        type: 'Contract',
        location: 'On-site',
        department: 'Management',
        description: 'Lead agile teams to deliver projects on time and within budget. Strong communication skills are a must.',
        requirements: ['Agile/Scrum', 'JIRA', 'Client communication']
    }
];

const Careers = () => {
    const [selectedJob, setSelectedJob] = useState(null);
    const [applicationData, setApplicationData] = useState({
        name: '',
        email: '',
        resume: null,
        coverLetter: ''
    });

    const handleApplyClick = (job) => {
        setSelectedJob(job);
        // Prevent background scrolling when modal is open
        document.body.style.overflow = 'hidden';
    };

    const handleCloseModal = () => {
        setSelectedJob(null);
        document.body.style.overflow = 'unset';
    };

    const handleInputChange = (e) => {
        const { name, value, files } = e.target;
        setApplicationData({
            ...applicationData,
            [name]: files ? files[0] : value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Here you would typically send the data to a backend
        console.log('Application Submitted:', {
            jobId: selectedJob.id,
            jobTitle: selectedJob.title,
            ...applicationData
        });

        alert(`Application for ${selectedJob.title} submitted successfully!`);
        handleCloseModal();
        setApplicationData({ name: '', email: '', resume: null, coverLetter: '' });
    };

    return (
        <section id="careers" className="careers-section section-padding">
            <div className="container">
                <div className="section-header">
                    <span className="section-badge">Join Our Team</span>
                    <h2 className="section-title">
                        Build Your <span className="gradient-text">Career</span> With Us
                    </h2>
                    <p className="section-subtitle">
                        We're always looking for passionate people to join our growing team.
                        Check out our open positions below.
                    </p>
                </div>

                <div className="jobs-grid">
                    {jobs.map((job) => (
                        <div key={job.id} className="job-card glass-panel">
                            <div className="job-header">
                                <span className="job-dept">{job.department}</span>
                                <span className="job-type">{job.type}</span>
                            </div>
                            <h3 className="job-title">{job.title}</h3>
                            <div className="job-meta">
                                <span>📍 {job.location}</span>
                            </div>
                            <p className="job-desc">{job.description}</p>
                            <div className="job-tags">
                                {job.requirements.map((req, index) => (
                                    <span key={index} className="tag">{req}</span>
                                ))}
                            </div>
                            <button
                                className="btn btn-outline apply-btn"
                                onClick={() => handleApplyClick(job)}
                            >
                                Apply Now
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {/* Application Modal */}
            {selectedJob && (
                <div className="modal-overlay">
                    <div className="modal-content glass-panel">
                        <button className="close-modal" onClick={handleCloseModal}>&times;</button>
                        <div className="modal-header">
                            <h3>Apply for {selectedJob.title}</h3>
                            <p>{selectedJob.department} • {selectedJob.location}</p>
                        </div>

                        <form className="application-form" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    value={applicationData.name}
                                    onChange={handleInputChange}
                                    placeholder="Jane Doe"
                                />
                            </div>

                            <div className="form-group">
                                <label>Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    value={applicationData.email}
                                    onChange={handleInputChange}
                                    placeholder="jane@example.com"
                                />
                            </div>

                            <div className="form-group">
                                <label>Upload Resume (PDF/DOC)</label>
                                <div className="file-upload-wrapper">
                                    <input
                                        type="file"
                                        name="resume"
                                        accept=".pdf,.doc,.docx"
                                        onChange={handleInputChange}
                                        className="file-input"
                                        required
                                    />
                                    <div className="fake-file-btn">
                                        {applicationData.resume ? applicationData.resume.name : 'Choose File'}
                                    </div>
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Cover Letter</label>
                                <textarea
                                    name="coverLetter"
                                    rows="4"
                                    value={applicationData.coverLetter}
                                    onChange={handleInputChange}
                                    placeholder="Tell us why you're a great fit..."
                                ></textarea>
                            </div>

                            <button type="submit" className="btn btn-primary submit-app-btn">
                                Submit Application
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </section>
    );
};

export default Careers;
