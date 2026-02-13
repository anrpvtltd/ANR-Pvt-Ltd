import { sendEmail } from '../config/email.config.js';
import fs from 'fs/promises';
import path from 'path';

/**
 * Handle job application submission
 * POST /api/careers/apply
 */
export const submitJobApplication = async (req, res) => {
    try {
        const { name, email, phone, jobTitle, coverLetter } = req.body;
        const resume = req.file;

        // Validation
        if (!name || !email || !phone || !jobTitle) {
            // Delete uploaded file if validation fails
            if (resume) {
                await fs.unlink(resume.path).catch(console.error);
            }

            return res.status(400).json({
                success: false,
                message: 'Please provide all required fields',
            });
        }

        if (!resume) {
            return res.status(400).json({
                success: false,
                message: 'Please upload your resume (PDF/DOC/DOCX)',
            });
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            await fs.unlink(resume.path).catch(console.error);
            return res.status(400).json({
                success: false,
                message: 'Please provide a valid email address',
            });
        }

        // Send email to HR/Admin
        const adminEmailHTML = `
<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #3b82f6, #8b5cf6); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f8fafc; padding: 30px; border-radius: 0 0 10px 10px; }
        .field { margin-bottom: 15px; }
        .label { font-weight: bold; color: #3b82f6; }
        .value { margin-top: 5px; padding: 10px; background: white; border-radius: 5px; }
        .footer { text-align: center; margin-top: 20px; color: #94a3b8; font-size: 12px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>💼 New Job Application</h1>
        </div>
        <div class="content">
            <div class="field">
                <div class="label">🎯 Position:</div>
                <div class="value"><strong>${jobTitle}</strong></div>
            </div>
            <div class="field">
                <div class="label">👤 Candidate Name:</div>
                <div class="value">${name}</div>
            </div>
            <div class="field">
                <div class="label">📧 Email:</div>
                <div class="value"><a href="mailto:${email}">${email}</a></div>
            </div>
            <div class="field">
                <div class="label">📱 Phone:</div>
                <div class="value">${phone}</div>
            </div>
            ${coverLetter ? `
            <div class="field">
                <div class="label">📝 Cover Letter:</div>
                <div class="value">${coverLetter.replace(/\n/g, '<br>')}</div>
            </div>
            ` : ''}
            <div class="field">
                <div class="label">📎 Resume:</div>
                <div class="value">Attached (${resume.originalname})</div>
            </div>
            <div class="footer">
                <p>Applied on: ${new Date().toLocaleString()}</p>
                <p>ANR PVT LTD - HR Department</p>
            </div>
        </div>
    </div>
</body>
</html>
        `;

        const emailResult = await sendEmail({
            to: process.env.ADMIN_EMAIL,
            subject: `New Job Application: ${jobTitle} - ${name}`,
            html: adminEmailHTML,
            attachments: [
                {
                    filename: resume.originalname,
                    path: resume.path,
                },
            ],
        });

        // Send confirmation email to applicant
        const candidateEmailHTML = `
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
            <h1>✅ Application Received!</h1>
        </div>
        <div class="content">
            <p>Hi <strong>${name}</strong>,</p>
            <p>Thank you for applying for the <strong>${jobTitle}</strong> position at ANR PVT LTD!</p>
            <p>We have successfully received your application and resume. Our HR team will review your profile and get back to you within 5-7 business days.</p>
            <div style="background: white; padding: 20px; border-radius: 5px; margin: 20px 0;">
                <h3 style="color: #3b82f6; margin-top: 0;">Application Summary:</h3>
                <p><strong>Position:</strong> ${jobTitle}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Phone:</strong> ${phone}</p>
                <p><strong>Submitted:</strong> ${new Date().toLocaleString()}</p>
            </div>
            <p>If you have any questions, feel free to reach out to us at careers@anrpvtltd.com</p>
            <a href="${process.env.FRONTEND_URL || 'https://anrpvtltd.com'}" class="button">Visit Our Website</a>
            <div class="footer">
                <p><strong>ANR PVT LTD</strong><br>
                HR Department<br>
                📧 careers@anrpvtltd.com<br>
                🌐 www.anrpvtltd.com</p>
            </div>
        </div>
    </div>
</body>
</html>
        `;

        await sendEmail({
            to: email,
            subject: `Application Received - ${jobTitle} at ANR PVT LTD`,
            html: candidateEmailHTML,
        });

        // Delete uploaded file after sending (optional - comment out if you want to keep files)
        // await fs.unlink(resume.path).catch(console.error);

        if (emailResult.success) {
            res.status(200).json({
                success: true,
                message: 'Application submitted successfully! We will review your profile and get back to you soon.',
            });
        } else {
            res.status(500).json({
                success: false,
                message: 'Failed to submit application. Please try again later.',
            });
        }
    } catch (error) {
        console.error('Job application error:', error);

        // Clean up uploaded file on error
        if (req.file) {
            await fs.unlink(req.file.path).catch(console.error);
        }

        res.status(500).json({
            success: false,
            message: 'An error occurred while processing your application.',
        });
    }
};
