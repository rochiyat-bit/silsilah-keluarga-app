import { NextRequest } from 'next/server';
import { MemberService } from '@/lib/services/member.service';
import {
  successResponse,
  errorResponse,
  forbiddenResponse,
} from '@/lib/utils/response';
import logger from '@/lib/utils/logger';

/**
 * GET /api/tree - Get family tree data
 */
export async function GET(request: NextRequest) {
  try {
    const familyId = request.headers.get('x-family-id');
    if (!familyId) {
      return forbiddenResponse('No family associated with your account');
    }

    const treeData = await MemberService.getFamilyTree(familyId);

    return successResponse(treeData);
  } catch (error: any) {
    logger.error('Get family tree error:', error);
    return errorResponse(
      error.message || 'Failed to get family tree',
      error.statusCode || 500
    );
  }
}
