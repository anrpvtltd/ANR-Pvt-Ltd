import express from 'express';
import { body } from 'express-validator';
import { subscribeNewsletter } from '../controllers/newsletter.controller.js';
import { validateRequest } from '../utils/validator.js';

const router = express.Router();

/**
 * @route POST /api/newsletter/subscribe
 * @desc Subscribe to newsletter
 * @access Public
 */
router.post(
    '/subscribe',
    [
        body('email')
            .trim()
            .notEmpty().withMessage('Email is required')
            .isEmail().withMessage('Please provide a valid email'),
    ],
    validateRequest,
    subscribeNewsletter
);

export default router;
