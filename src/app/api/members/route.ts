import { NextRequest } from 'next/server';
import { memberSchema } from '@/lib/validations/member';
import { MemberService } from '@/lib/services/member.service';
import {
  successResponse,
  createdResponse,
  errorResponse,
  validationErrorResponse,
  forbiddenResponse,
} from '@/lib/utils/response';
import logger from '@/lib/utils/logger';

/**
 * GET /api/members - Get all members in family
 */
export async function GET(request: NextRequest) {
  try {
    const familyId = request.headers.get('x-family-id');
    if (!familyId) {
      return forbiddenResponse('No family associated with your account');
    }

    const searchParams = request.nextUrl.searchParams;
    const search = searchParams.get('search') || undefined;
    const gender = searchParams.get('gender') as 'male' | 'female' | undefined;
    const isAlive = searchParams.get('isAlive') === 'true' ? true : searchParams.get('isAlive') === 'false' ? false : undefined;
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '50');

    const result = await MemberService.getFamilyMembers(familyId, {
      search,
      gender,
      isAlive,
      page,
      limit,
    });

    return successResponse(result.members, undefined, {
      page: result.page,
      limit: result.limit,
      total: result.total,
      totalPages: result.totalPages,
    });
  } catch (error: any) {
    logger.error('Get members error:', error);
    return errorResponse(
      error.message || 'Failed to get members',
      error.statusCode || 500
    );
  }
}

/**
 * POST /api/members - Create new member
 */
export async function POST(request: NextRequest) {
  try {
    const familyId = request.headers.get('x-family-id');
    const userRole = request.headers.get('x-user-role');

    if (!familyId) {
      return forbiddenResponse('No family associated with your account');
    }

    // Check permissions
    if (userRole === 'viewer') {
      return forbiddenResponse('You do not have permission to create members');
    }

    const body = await request.json();

    // Validate input
    const validation = memberSchema.safeParse(body);
    if (!validation.success) {
      return validationErrorResponse(validation.error.errors);
    }

    const member = await MemberService.createMember(familyId, validation.data);

    return createdResponse(member, 'Member created successfully');
  } catch (error: any) {
    logger.error('Create member error:', error);
    return errorResponse(
      error.message || 'Failed to create member',
      error.statusCode || 500
    );
  }
}
