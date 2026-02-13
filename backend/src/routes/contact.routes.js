import express from 'express';
import { body } from 'express-validator';
import { submitContactForm } from '../controllers/contact.controller.js';
import { validateRequest } from '../utils/validator.js';

const router = express.Router();

/**
 * @route POST /api/contact
 * @desc Submit contact form
 * @access Public
 */
router.post(
    '/',
    [
        body('name')
            .trim()
            .notEmpty().withMessage('Name is required')
            .isLength({ min: 2, max: 100 }).withMessage('Name must be between 2-100 characters'),
        body('email')
            .trim()
            .notEmpty().withMessage('Email is required')
            .isEmail().withMessage('Please provide a valid email'),
        body('details')
            .trim()
            .notEmpty().withMessage('Message is required')
            .isLength({ min: 10, max: 1000 }).withMessage('Message must be between 10-1000 characters'),
    ],
    validateRequest,
    submitContactForm
);

export default router;
