import React, { useState } from 'react';
import './Careers.css';
import { submitJobApplication } from '../services/api.service';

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
        phone: '',
        resume: null,
        coverLetter: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null);

    const handleApplyClick = (job) => {
        setSelectedJob(job);
        setSubmitStatus(null);
        // Prevent background scrolling when modal is open
        document.body.style.overflow = 'hidden';
    };

    const handleCloseModal = () => {
        setSelectedJob(null);
        setSubmitStatus(null);
        setApplicationData({ name: '', email: '', phone: '', resume: null, coverLetter: '' });
        document.body.style.overflow = 'unset';
    };

    const handleInputChange = (e) => {
        const { name, value, files } = e.target;
        setApplicationData({
            ...applicationData,
            [name]: files ? files[0] : value
        });
        if (submitStatus) setSubmitStatus(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus(null);

        try {
            // Create FormData for file upload
            const formData = new FormData();
            formData.append('name', applicationData.name);
            formData.append('email', applicationData.email);
            formData.append('phone', applicationData.phone);
            formData.append('jobTitle', selectedJob.title);
            formData.append('coverLetter', applicationData.coverLetter);
            formData.append('resume', applicationData.resume);

            const response = await submitJobApplication(formData);
            console.log('✅ Job application submitted:', response);

            setSubmitStatus('success');

            // Close modal after 2 seconds
            setTimeout(() => {
                handleCloseModal();
            }, 2000);

        } catch (error) {
            console.error('❌ Job application error:', error);
            setSubmitStatus('error');
        } finally {
            setIsSubmitting(false);
        }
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
                                <label>Phone Number</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    required
                                    value={applicationData.phone}
                                    onChange={handleInputChange}
                                    placeholder="+91 1234567890"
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

                            {/* Status Messages */}
                            {submitStatus === 'success' && (
                                <div style={{
                                    padding: '12px',
                                    background: 'rgba(34, 197, 94, 0.1)',
                                    border: '1px solid rgba(34, 197, 94, 0.3)',
                                    borderRadius: '8px',
                                    color: '#22c55e',
                                    marginBottom: '1rem',
                                    textAlign: 'center'
                                }}>
                                    ✅ Application submitted successfully! We'll review your profile and get back to you.
                                </div>
                            )}

                            {submitStatus === 'error' && (
                                <div style={{
                                    padding: '12px',
                                    background: 'rgba(239, 68, 68, 0.1)',
                                    border: '1px solid rgba(239, 68, 68, 0.3)',
                                    borderRadius: '8px',
                                    color: '#ef4444',
                                    marginBottom: '1rem',
                                    textAlign: 'center'
                                }}>
                                    ❌ Failed to submit application. Please try again.
                                </div>
                            )}

                            <button
                                type="submit"
                                className="btn btn-primary submit-app-btn"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? 'Submitting...' : 'Submit Application'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </section>
    );
};

export default Careers;
