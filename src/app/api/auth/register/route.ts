import { NextRequest } from 'next/server';
import { registerSchema } from '@/lib/validations/auth';
import { AuthService } from '@/lib/services/auth.service';
import { generateTokens } from '@/lib/utils/jwt';
import {
  createdResponse,
  errorResponse,
  validationErrorResponse,
} from '@/lib/utils/response';
import logger from '@/lib/utils/logger';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate input
    const validation = registerSchema.safeParse(body);
    if (!validation.success) {
      return validationErrorResponse(validation.error.errors);
    }

    const { name, email, password, familyName } = validation.data;

    // Register user
    const { user, family } = await AuthService.register({
      name,
      email,
      password,
      familyName,
    });

    // Generate tokens
    const tokens = generateTokens({
      userId: user.id,
      email: user.email,
      role: user.role,
      familyId: family.id,
    });

    // Create response with cookies
    const response = createdResponse(
      {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          familyId: user.familyId,
          emailVerified: user.emailVerified,
        },
        family: {
          id: family.id,
          name: family.name,
        },
      },
      'Registration successful. Please check your email to verify your account.'
    );

    // Set auth cookies
    response.cookies.set('accessToken', tokens.accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 15 * 60, // 15 minutes
    });

    response.cookies.set('refreshToken', tokens.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60, // 7 days
    });

    return response;
  } catch (error: any) {
    logger.error('Registration error:', error);
    return errorResponse(
      error.message || 'Registration failed',
      error.statusCode || 500,
      error.constructor.name
    );
  }
}
