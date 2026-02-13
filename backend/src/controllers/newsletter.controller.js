import { sendEmail } from '../config/email.config.js';

/**
 * Handle newsletter subscription
 * POST /api/newsletter/subscribe
 */
export const subscribeNewsletter = async (req, res) => {
    try {
        const { email } = req.body;

        // Validation
        if (!email) {
            return res.status(400).json({
                success: false,
                message: 'Email is required',
            });
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: 'Please provide a valid email address',
            });
        }

        // Send confirmation email to subscriber
        const subscriberEmailHTML = `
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
            <h1>🎉 Welcome to ANR PVT LTD!</h1>
        </div>
        <div class="content">
            <p>Thank you for subscribing to our newsletter!</p>
            <p>You'll now receive:</p>
            <ul>
                <li>✅ Latest updates on our services and solutions</li>
                <li>✅ Technology insights and industry trends</li>
                <li>✅ Exclusive offers and announcements</li>
                <li>✅ Expert tips and best practices</li>
            </ul>
            <p>Stay tuned for our first newsletter coming soon!</p>
            <a href="${process.env.FRONTEND_URL || 'https://anrpvtltd.com'}" class="button">Visit Our Website</a>
            <div class="footer">
                <p><strong>ANR PVT LTD</strong><br>
                Premium Software Solutions<br>
                📧 ${process.env.ADMIN_EMAIL}</p>
                <p style="font-size: 10px; margin-top: 10px;">
                    You're receiving this email because you subscribed to our newsletter.<br>
                    If you wish to unsubscribe, <a href="#">click here</a>.
                </p>
            </div>
        </div>
    </div>
</body>
</html>
        `;

        const emailResult = await sendEmail({
            to: email,
            subject: 'Welcome to ANR PVT LTD Newsletter! 🎉',
            html: subscriberEmailHTML,
        });

        // Notify admin about new subscriber
        const adminEmailHTML = `
<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #3b82f6, #8b5cf6); color: white; padding: 20px; text-align: center; }
        .content { background: #f8fafc; padding: 20px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h2>📬 New Newsletter Subscription</h2>
        </div>
        <div class="content">
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Subscribed on:</strong> ${new Date().toLocaleString()}</p>
        </div>
    </div>
</body>
</html>
        `;

        await sendEmail({
            to: process.env.ADMIN_EMAIL,
            subject: 'New Newsletter Subscription',
            html: adminEmailHTML,
        });

        if (emailResult.success) {
            res.status(200).json({
                success: true,
                message: 'Thank you for subscribing! Please check your email for confirmation.',
            });
        } else {
            res.status(500).json({
                success: false,
                message: 'Failed to subscribe. Please try again later.',
            });
        }
    } catch (error) {
        console.error('Newsletter subscription error:', error);
        res.status(500).json({
            success: false,
            message: 'An error occurred while processing your subscription.',
        });
    }
};
