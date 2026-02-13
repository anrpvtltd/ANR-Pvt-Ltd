import { sendEmail } from '../config/email.config.js';

/**
 * Handle contact form submission
 * POST /api/contact
 */
export const submitContactForm = async (req, res) => {
    try {
        const { name, email, details } = req.body;

        // Validation
        if (!name || !email || !details) {
            return res.status(400).json({
                success: false,
                message: 'Please provide all required fields: name, email, and details.',
            });
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: 'Please provide a valid email address.',
            });
        }

        // Send email to admin
        const adminEmailHTML = `
<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #3b82f6, #8b5cf6); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f8fafc; padding: 30px; border-radius: 0 0 10px 10px; }
        .field { margin-bottom: 20px; }
        .label { font-weight: bold; color: #3b82f6; }
        .value { margin-top: 5px; padding: 10px; background: white; border-radius: 5px; }
        .footer { text-align: center; margin-top: 20px; color: #94a3b8; font-size: 12px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🎉 New Contact Form Submission</h1>
        </div>
        <div class="content">
            <div class="field">
                <div class="label">👤 Name:</div>
                <div class="value">${name}</div>
            </div>
            <div class="field">
                <div class="label">📧 Email:</div>
                <div class="value"><a href="mailto:${email}">${email}</a></div>
            </div>
            <div class="field">
                <div class="label">💬 Message:</div>
                <div class="value">${details.replace(/\n/g, '<br>')}</div>
            </div>
            <div class="footer">
                <p>Received on: ${new Date().toLocaleString()}</p>
                <p>ANR PVT LTD - Premium Software Solutions</p>
            </div>
        </div>
    </div>
</body>
</html>
        `;

        const adminEmailResult = await sendEmail({
            to: process.env.ADMIN_EMAIL,
            subject: `New Contact Form Submission from ${name}`,
            html: adminEmailHTML,
        });

        // Send confirmation email to user
        const userEmailHTML = `
<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #3b82f6, #8b5cf6); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f8fafc; padding: 30px; }
        .button { display: inline-block; background: #3b82f6; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 20px 0; }
        .footer { text-align: center; margin-top: 20px; color: #94a3b8; font-size: 12px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>✅ Thank You for Contacting Us!</h1>
        </div>
        <div class="content">
            <p>Hi <strong>${name}</strong>,</p>
            <p>Thank you for reaching out to ANR PVT LTD! We have received your message and our team will get back to you as soon as possible.</p>
            <p><strong>Your Message:</strong></p>
            <p style="background: white; padding: 15px; border-radius: 5px;">${details.replace(/\n/g, '<br>')}</p>
            <p>We typically respond within 24-48 hours during business days.</p>
            <a href="${process.env.FRONTEND_URL || 'https://anrpvtltd.com'}" class="button">Visit Our Website</a>
            <div class="footer">
                <p><strong>ANR PVT LTD</strong><br>
                Premium Software Solutions<br>
                📧 ${process.env.ADMIN_EMAIL}<br>
                📱 +91 123 456 7890</p>
            </div>
        </div>
    </div>
</body>
</html>
        `;

        await sendEmail({
            to: email,
            subject: 'Thank you for contacting ANR PVT LTD',
            html: userEmailHTML,
        });

        // Response
        if (adminEmailResult.success) {
            res.status(200).json({
                success: true,
                message: 'Thank you! Your message has been sent successfully. We will get back to you soon.',
            });
        } else {
            res.status(500).json({
                success: false,
                message: 'Failed to send email. Please try again later.',
            });
        }
    } catch (error) {
        console.error('Contact form error:', error);
        res.status(500).json({
            success: false,
            message: 'An error occurred while processing your request.',
        });
    }
};
