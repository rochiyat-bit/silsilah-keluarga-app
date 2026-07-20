import { NextRequest } from 'next/server';
import { loginSchema } from '@/lib/validations/auth';
import { AuthService } from '@/lib/services/auth.service';
import { generateTokens } from '@/lib/utils/jwt';
import {
  successResponse,
  errorResponse,
  validationErrorResponse,
} from '@/lib/utils/response';
import logger from '@/lib/utils/logger';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate input
    const validation = loginSchema.safeParse(body);
    if (!validation.success) {
      return validationErrorResponse(validation.error.errors);
    }

    const { email, password } = validation.data;

    // Authenticate user
    const user = await AuthService.login(email, password);

    // Generate tokens
    const tokens = generateTokens({
      userId: user.id,
      email: user.email,
      role: user.role,
      familyId: user.familyId,
    });

    // Create response
    const response = successResponse(
      {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          familyId: user.familyId,
          emailVerified: user.emailVerified,
          image: user.image,
        },
      },
      'Login successful'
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
    logger.error('Login error:', error);
    return errorResponse(
      error.message || 'Login failed',
      error.statusCode || 500,
      error.constructor.name
    );
  }
}
