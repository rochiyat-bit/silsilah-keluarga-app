import nodemailer from 'nodemailer';
import logger from './logger';

// Create reusable transporter
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

export interface EmailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

/**
 * Send email
 */
export async function sendEmail(options: EmailOptions): Promise<boolean> {
  try {
    const info = await transporter.sendMail({
      from: process.env.SMTP_FROM || '"Family Tree App" <noreply@familytree.com>',
      to: options.to,
      subject: options.subject,
      text: options.text,
      html: options.html,
    });

    logger.info(`Email sent: ${info.messageId}`);
    return true;
  } catch (error) {
    logger.error('Failed to send email:', error);
    return false;
  }
}

/**
 * Send verification email
 */
export async function sendVerificationEmail(
  email: string,
  verificationToken: string
): Promise<boolean> {
  const verificationUrl = `${process.env.APP_URL}/verify-email?token=${verificationToken}`;

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2>Email Verification</h2>
      <p>Thank you for registering with Family Tree App!</p>
      <p>Please click the button below to verify your email address:</p>
      <a href="${verificationUrl}" style="display: inline-block; padding: 12px 24px; background-color: #4F46E5; color: white; text-decoration: none; border-radius: 6px; margin: 16px 0;">
        Verify Email
      </a>
      <p>Or copy and paste this link into your browser:</p>
      <p style="color: #6B7280; word-break: break-all;">${verificationUrl}</p>
      <p style="color: #6B7280; font-size: 14px; margin-top: 24px;">
        If you didn't create an account, you can safely ignore this email.
      </p>
    </div>
  `;

  return sendEmail({
    to: email,
    subject: 'Verify your email address',
    html,
    text: `Please verify your email by visiting: ${verificationUrl}`,
  });
}

/**
 * Send password reset email
 */
export async function sendPasswordResetEmail(
  email: string,
  resetToken: string
): Promise<boolean> {
  const resetUrl = `${process.env.APP_URL}/reset-password?token=${resetToken}`;

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2>Password Reset Request</h2>
      <p>You requested to reset your password for Family Tree App.</p>
      <p>Please click the button below to reset your password:</p>
      <a href="${resetUrl}" style="display: inline-block; padding: 12px 24px; background-color: #4F46E5; color: white; text-decoration: none; border-radius: 6px; margin: 16px 0;">
        Reset Password
      </a>
      <p>Or copy and paste this link into your browser:</p>
      <p style="color: #6B7280; word-break: break-all;">${resetUrl}</p>
      <p style="color: #DC2626; font-size: 14px; margin-top: 24px;">
        This link will expire in 1 hour.
      </p>
      <p style="color: #6B7280; font-size: 14px;">
        If you didn't request a password reset, you can safely ignore this email.
      </p>
    </div>
  `;

  return sendEmail({
    to: email,
    subject: 'Password Reset Request',
    html,
    text: `Reset your password by visiting: ${resetUrl}`,
  });
}

/**
 * Send invitation email
 */
export async function sendInvitationEmail(
  email: string,
  familyName: string,
  inviterName: string,
  invitationToken: string
): Promise<boolean> {
  const invitationUrl = `${process.env.APP_URL}/accept-invitation?token=${invitationToken}`;

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2>Family Tree Invitation</h2>
      <p>${inviterName} has invited you to join the "${familyName}" family tree on Family Tree App!</p>
      <p>Click the button below to accept the invitation:</p>
      <a href="${invitationUrl}" style="display: inline-block; padding: 12px 24px; background-color: #4F46E5; color: white; text-decoration: none; border-radius: 6px; margin: 16px 0;">
        Accept Invitation
      </a>
      <p>Or copy and paste this link into your browser:</p>
      <p style="color: #6B7280; word-break: break-all;">${invitationUrl}</p>
      <p style="color: #DC2626; font-size: 14px; margin-top: 24px;">
        This invitation will expire in 7 days.
      </p>
    </div>
  `;

  return sendEmail({
    to: email,
    subject: `You're invited to join ${familyName} family tree`,
    html,
    text: `Accept your invitation by visiting: ${invitationUrl}`,
  });
}
