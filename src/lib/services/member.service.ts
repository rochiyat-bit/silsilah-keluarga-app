/**
 * Member Service
 * Handles family member operations
 */

import { Member, Relationship, Photo, Document } from '@/lib/db/models';
import { NotFoundError, AuthorizationError } from '@/lib/utils/errors';
import logger from '@/lib/utils/logger';
import { Op } from 'sequelize';
import type { MemberInput } from '@/lib/validations/member';

export class MemberService {
  /**
   * Get all members in a family
   */
  static async getFamilyMembers(
    familyId: string,
    options?: {
      search?: string;
      gender?: 'male' | 'female';
      isAlive?: boolean;
      page?: number;
      limit?: number;
    }
  ) {
    const where: any = { familyId };

    // Add filters
    if (options?.search) {
      where[Op.or] = [
        { firstName: { [Op.iLike]: `%${options.search}%` } },
        { lastName: { [Op.iLike]: `%${options.search}%` } },
        { nickname: { [Op.iLike]: `%${options.search}%` } },
      ];
    }

    if (options?.gender) {
      where.gender = options.gender;
    }

    if (options?.isAlive !== undefined) {
      where.isAlive = options.isAlive;
    }

    const page = options?.page || 1;
    const limit = options?.limit || 50;
    const offset = (page - 1) * limit;

    const { count, rows } = await Member.findAndCountAll({
      where,
      limit,
      offset,
      order: [['firstName', 'ASC']],
      include: [
        {
          model: Photo,
          as: 'photos',
          where: { isPrimary: true },
          required: false,
        },
      ],
    });

    return {
      members: rows,
      total: count,
      page,
      limit,
      totalPages: Math.ceil(count / limit),
    };
  }

  /**
   * Get member by ID with relationships
   */
  static async getMemberById(memberId: string, familyId: string) {
    const member = await Member.findOne({
      where: { id: memberId, familyId },
      include: [
        { model: Photo, as: 'photos' },
        { model: Document, as: 'documents' },
      ],
    });

    if (!member) {
      throw new NotFoundError('Member not found');
    }

    // Get relationships
    const relationships = await Relationship.findAll({
      where: {
        [Op.or]: [{ memberId }, { relatedMemberId: memberId }],
      },
      include: [
        { model: Member, as: 'member' },
        { model: Member, as: 'relatedMember' },
      ],
    });

    // Organize relationships
    const parents: Member[] = [];
    const children: Member[] = [];
    const spouses: Member[] = [];

    relationships.forEach((rel) => {
      if (rel.memberId === memberId) {
        if (rel.relationType === 'parent') {
          parents.push(rel.relatedMember as any);
        } else if (rel.relationType === 'child') {
          children.push(rel.relatedMember as any);
        } else if (rel.relationType === 'spouse') {
          spouses.push(rel.relatedMember as any);
        }
      } else {
        if (rel.relationType === 'child') {
          parents.push(rel.member as any);
        } else if (rel.relationType === 'parent') {
          children.push(rel.member as any);
        } else if (rel.relationType === 'spouse') {
          spouses.push(rel.member as any);
        }
      }
    });

    return {
      ...member.toJSON(),
      parents,
      children,
      spouses,
    };
  }

  /**
   * Create new member
   */
  static async createMember(familyId: string, data: MemberInput) {
    const member = await Member.create({
      ...data,
      familyId,
    });

    logger.info(`Member created: ${member.id}`);

    return member;
  }

  /**
   * Update member
   */
  static async updateMember(
    memberId: string,
    familyId: string,
    data: Partial<MemberInput>
  ) {
    const member = await Member.findOne({
      where: { id: memberId, familyId },
    });

    if (!member) {
      throw new NotFoundError('Member not found');
    }

    await member.update(data);

    logger.info(`Member updated: ${member.id}`);

    return member;
  }

  /**
   * Delete member
   */
  static async deleteMember(memberId: string, familyId: string) {
    const member = await Member.findOne({
      where: { id: memberId, familyId },
    });

    if (!member) {
      throw new NotFoundError('Member not found');
    }

    await member.destroy();

    logger.info(`Member deleted: ${memberId}`);

    return true;
  }

  /**
   * Get family tree data
   */
  static async getFamilyTree(familyId: string) {
    const members = await Member.findAll({
      where: { familyId },
      include: [
        {
          model: Photo,
          as: 'photos',
          where: { isPrimary: true },
          required: false,
        },
      ],
    });

    const relationships = await Relationship.findAll({
      where: { isActive: true },
      include: [
        {
          model: Member,
          as: 'member',
          where: { familyId },
        },
      ],
    });

    return {
      members,
      relationships,
    };
  }
}
