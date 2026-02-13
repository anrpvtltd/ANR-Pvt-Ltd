import express from 'express';
import { body } from 'express-validator';
import { submitJobApplication } from '../controllers/career.controller.js';
import { uploadResume } from '../config/upload.config.js';
import { validateRequest } from '../utils/validator.js';

const router = express.Router();

/**
 * @route POST /api/careers/apply
 * @desc Submit job application with resume
 * @access Public
 */
router.post(
    '/apply',
    uploadResume.single('resume'), // Handle file upload
    [
        body('name')
            .trim()
            .notEmpty().withMessage('Name is required')
            .isLength({ min: 2, max: 100 }).withMessage('Name must be between 2-100 characters'),
        body('email')
            .trim()
            .notEmpty().withMessage('Email is required')
            .isEmail().withMessage('Please provide a valid email'),
        body('phone')
            .trim()
            .notEmpty().withMessage('Phone number is required')
            .matches(/^[0-9+\-\s()]+$/).withMessage('Please provide a valid phone number'),
        body('jobTitle')
            .trim()
            .notEmpty().withMessage('Job title is required'),
        body('coverLetter')
            .optional()
            .trim()
            .isLength({ max: 2000 }).withMessage('Cover letter must not exceed 2000 characters'),
    ],
    validateRequest,
    submitJobApplication
);

// Error handling for multer
router.use((error, req, res, next) => {
    if (error instanceof multer.MulterError) {
        if (error.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({
                success: false,
                message: 'File size too large. Maximum size is 5MB.',
            });
        }
        return res.status(400).json({
            success: false,
            message: error.message,
        });
    }

    if (error) {
        return res.status(400).json({
            success: false,
            message: error.message,
        });
    }

    next();
});

export default router;
