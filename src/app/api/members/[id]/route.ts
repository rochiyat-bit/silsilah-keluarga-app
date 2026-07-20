import { NextRequest } from 'next/server';
import { memberSchema } from '@/lib/validations/member';
import { MemberService } from '@/lib/services/member.service';
import {
  successResponse,
  noContentResponse,
  errorResponse,
  validationErrorResponse,
  forbiddenResponse,
} from '@/lib/utils/response';
import logger from '@/lib/utils/logger';

/**
 * GET /api/members/[id] - Get member by ID
 */
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const familyId = request.headers.get('x-family-id');
    if (!familyId) {
      return forbiddenResponse('No family associated with your account');
    }

    const member = await MemberService.getMemberById(params.id, familyId);

    return successResponse(member);
  } catch (error: any) {
    logger.error('Get member error:', error);
    return errorResponse(
      error.message || 'Failed to get member',
      error.statusCode || 500
    );
  }
}

/**
 * PATCH /api/members/[id] - Update member
 */
export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const familyId = request.headers.get('x-family-id');
    const userRole = request.headers.get('x-user-role');

    if (!familyId) {
      return forbiddenResponse('No family associated with your account');
    }

    if (userRole === 'viewer') {
      return forbiddenResponse('You do not have permission to update members');
    }

    const body = await request.json();

    // Validate input
    const validation = memberSchema.partial().safeParse(body);
    if (!validation.success) {
      return validationErrorResponse(validation.error.errors);
    }

    const member = await MemberService.updateMember(
      params.id,
      familyId,
      validation.data
    );

    return successResponse(member, 'Member updated successfully');
  } catch (error: any) {
    logger.error('Update member error:', error);
    return errorResponse(
      error.message || 'Failed to update member',
      error.statusCode || 500
    );
  }
}

/**
 * DELETE /api/members/[id] - Delete member
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const familyId = request.headers.get('x-family-id');
    const userRole = request.headers.get('x-user-role');

    if (!familyId) {
      return forbiddenResponse('No family associated with your account');
    }

    if (userRole !== 'admin') {
      return forbiddenResponse('Only admins can delete members');
    }

    await MemberService.deleteMember(params.id, familyId);

    return noContentResponse();
  } catch (error: any) {
    logger.error('Delete member error:', error);
    return errorResponse(
      error.message || 'Failed to delete member',
      error.statusCode || 500
    );
  }
}
