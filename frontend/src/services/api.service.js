/**
 * API Service - Backend Integration
 * Base URL configuration and API calls
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

/**
 * Generic fetch wrapper with error handling
 */
const apiRequest = async (endpoint, options = {}) => {
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers,
            },
            ...options,
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Something went wrong');
        }

        return data;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
};

/**
 * Contact Form Submission
 * @param {Object} formData - { name, email, details }
 */
export const submitContactForm = async (formData) => {
    return apiRequest('/contact', {
        method: 'POST',
        body: JSON.stringify(formData),
    });
};

/**
 * Job Application Submission
 * @param {FormData} formData - FormData with resume file
 */
export const submitJobApplication = async (formData) => {
    try {
        const response = await fetch(`${API_BASE_URL}/careers/apply`, {
            method: 'POST',
            body: formData, // Don't set Content-Type for FormData
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Failed to submit application');
        }

        return data;
    } catch (error) {
        console.error('Job Application Error:', error);
        throw error;
    }
};

/**
 * Newsletter Subscription
 * @param {string} email
 */
export const subscribeNewsletter = async (email) => {
    return apiRequest('/newsletter/subscribe', {
        method: 'POST',
        body: JSON.stringify({ email }),
    });
};

/**
 * Health Check
 */
export const healthCheck = async () => {
    return apiRequest('/health');
};

export default {
    submitContactForm,
    submitJobApplication,
    subscribeNewsletter,
    healthCheck,
};
