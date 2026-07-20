/**
 * Authentication Service
 * Handles user authentication, registration, and password management
 */

import { User, Family } from '@/lib/db/models';
import { generateToken } from '@/lib/utils/helpers';
import { sendVerificationEmail, sendPasswordResetEmail } from '@/lib/utils/email';
import {
  AuthenticationError,
  ConflictError,
  NotFoundError,
  ValidationError,
} from '@/lib/utils/errors';
import logger from '@/lib/utils/logger';
import sequelize from '@/lib/db';
import { Transaction } from 'sequelize';

export class AuthService {
  /**
   * Register new user with family
   */
  static async register(data: {
    name: string;
    email: string;
    password: string;
    familyName: string;
  }): Promise<{ user: User; family: Family }> {
    const transaction: Transaction = await sequelize.transaction();

    try {
      // Check if user already exists
      const existingUser = await User.findOne({ where: { email: data.email } });
      if (existingUser) {
        throw new ConflictError('User with this email already exists');
      }

      // Create verification token
      const verificationToken = generateToken();

      // Create user first (to get userId for family.createdBy)
      const user = await User.create(
        {
          name: data.name,
          email: data.email,
          password: data.password,
          role: 'admin',
          emailVerificationToken: verificationToken,
          provider: 'credentials',
        },
        { transaction }
      );

      // Create family
      const family = await Family.create(
        {
          name: data.familyName,
          createdBy: user.id,
        },
        { transaction }
      );

      // Update user's familyId
      await user.update({ familyId: family.id }, { transaction });

      await transaction.commit();

      // Send verification email (async, don't wait)
      sendVerificationEmail(user.email, verificationToken).catch((error) => {
        logger.error('Failed to send verification email:', error);
      });

      logger.info(`User registered successfully: ${user.email}`);

      return { user, family };
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  /**
   * Verify user email
   */
  static async verifyEmail(token: string): Promise<User> {
    const user = await User.findOne({
      where: { emailVerificationToken: token },
    });

    if (!user) {
      throw new NotFoundError('Invalid verification token');
    }

    if (user.emailVerified) {
      throw new ValidationError('Email already verified');
    }

    await user.update({
      emailVerified: true,
      emailVerificationToken: null,
    });

    logger.info(`Email verified for user: ${user.email}`);

    return user;
  }

  /**
   * Login user
   */
  static async login(email: string, password: string): Promise<User> {
    const user = await User.findOne({ where: { email } });

    if (!user) {
      throw new AuthenticationError('Invalid credentials');
    }

    if (user.provider !== 'credentials') {
      throw new AuthenticationError(
        `Please sign in with ${user.provider}`
      );
    }

    const isValid = await user.validatePassword(password);
    if (!isValid) {
      throw new AuthenticationError('Invalid credentials');
    }

    logger.info(`User logged in: ${user.email}`);

    return user;
  }

  /**
   * Request password reset
   */
  static async requestPasswordReset(email: string): Promise<boolean> {
    const user = await User.findOne({ where: { email } });

    if (!user) {
      // Don't reveal if email exists
      return true;
    }

    if (user.provider !== 'credentials') {
      throw new ValidationError(
        `You signed up with ${user.provider}. Please use that to sign in.`
      );
    }

    const resetToken = generateToken();
    const resetExpires = new Date(Date.now() + 3600000); // 1 hour

    await user.update({
      resetPasswordToken: resetToken,
      resetPasswordExpires: resetExpires,
    });

    // Send reset email
    const sent = await sendPasswordResetEmail(user.email, resetToken);

    if (!sent) {
      logger.error(`Failed to send password reset email to: ${user.email}`);
    }

    logger.info(`Password reset requested for user: ${user.email}`);

    return true;
  }

  /**
   * Reset password with token
   */
  static async resetPassword(token: string, newPassword: string): Promise<User> {
    const user = await User.findOne({
      where: { resetPasswordToken: token },
    });

    if (!user) {
      throw new NotFoundError('Invalid or expired reset token');
    }

    if (!user.resetPasswordExpires || user.resetPasswordExpires < new Date()) {
      throw new ValidationError('Reset token has expired');
    }

    await user.update({
      password: newPassword,
      resetPasswordToken: null,
      resetPasswordExpires: null,
    });

    logger.info(`Password reset successfully for user: ${user.email}`);

    return user;
  }

  /**
   * Change password (authenticated user)
   */
  static async changePassword(
    userId: string,
    currentPassword: string,
    newPassword: string
  ): Promise<User> {
    const user = await User.findByPk(userId);

    if (!user) {
      throw new NotFoundError('User not found');
    }

    if (user.provider !== 'credentials') {
      throw new ValidationError(
        `You signed up with ${user.provider}. Cannot change password.`
      );
    }

    const isValid = await user.validatePassword(currentPassword);
    if (!isValid) {
      throw new AuthenticationError('Current password is incorrect');
    }

    await user.update({ password: newPassword });

    logger.info(`Password changed for user: ${user.email}`);

    return user;
  }
}
