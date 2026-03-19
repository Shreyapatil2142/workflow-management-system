const nodemailer = require('nodemailer');

const sendEmail = async (options) => {
    try {
        // We are using a basic SMTP config (e.g. ethereal for fallback/dev)
        const transporter = nodemailer.createTransport({
            host: process.env.EMAIL_HOST || 'smtp.ethereal.email',
            port: process.env.EMAIL_PORT || 587,
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });

        const mailOptions = {
            from: 'Workflow System <no-reply@workflowsystem.com>',
            to: options.email,
            subject: options.subject,
            text: options.message
        };

        const info = await transporter.sendMail(mailOptions);
        console.log('Message sent: %s', info.messageId);
    } catch (error) {
        console.error('Email could not be sent:', error);
    }
};

module.exports = sendEmail;
