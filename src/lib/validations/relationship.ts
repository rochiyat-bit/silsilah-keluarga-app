import { z } from 'zod';

/**
 * Create/Update relationship schema
 */
export const relationshipSchema = z.object({
  memberId: z.string().uuid('Invalid member ID'),
  relatedMemberId: z.string().uuid('Invalid related member ID'),
  relationType: z.enum(['parent', 'spouse', 'child'], {
    required_error: 'Relationship type is required',
  }),
  marriageDate: z.string().optional().nullable(),
  divorceDate: z.string().optional().nullable(),
  isActive: z.boolean().default(true),
  metadata: z.record(z.any()).optional(),
}).refine((data) => data.memberId !== data.relatedMemberId, {
  message: 'Member cannot have relationship with themselves',
  path: ['relatedMemberId'],
});

export type RelationshipInput = z.infer<typeof relationshipSchema>;

/**
 * Add parent schema
 */
export const addParentSchema = z.object({
  childId: z.string().uuid('Invalid child ID'),
  parentId: z.string().uuid('Invalid parent ID'),
});

export type AddParentInput = z.infer<typeof addParentSchema>;

/**
 * Add spouse schema
 */
export const addSpouseSchema = z.object({
  memberId: z.string().uuid('Invalid member ID'),
  spouseId: z.string().uuid('Invalid spouse ID'),
  marriageDate: z.string().optional().nullable(),
  divorceDate: z.string().optional().nullable(),
  isActive: z.boolean().default(true),
});

export type AddSpouseInput = z.infer<typeof addSpouseSchema>;

/**
 * Add child schema
 */
export const addChildSchema = z.object({
  parentId: z.string().uuid('Invalid parent ID'),
  childId: z.string().uuid('Invalid child ID'),
  isAdopted: z.boolean().default(false),
});

export type AddChildInput = z.infer<typeof addChildSchema>;
