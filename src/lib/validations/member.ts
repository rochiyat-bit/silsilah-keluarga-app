import { z } from 'zod';

/**
 * Create/Update member schema
 */
export const memberSchema = z.object({
  firstName: z.string().min(1, 'First name is required').max(100),
  lastName: z.string().max(100).optional(),
  nickname: z.string().max(100).optional(),
  gender: z.enum(['male', 'female'], {
    required_error: 'Gender is required',
  }),
  birthDate: z.string().optional().nullable(),
  birthPlace: z.string().max(200).optional(),
  deathDate: z.string().optional().nullable(),
  deathPlace: z.string().max(200).optional(),
  isAlive: z.boolean().default(true),
  maritalStatus: z.enum(['single', 'married', 'divorced', 'widowed']).optional(),
  occupation: z.string().max(200).optional(),
  education: z.string().max(200).optional(),
  bio: z.string().max(5000).optional(),
  photoUrl: z.string().url().optional().or(z.literal('')),
  email: z.string().email().optional().or(z.literal('')),
  phone: z.string().max(50).optional(),
  address: z.string().max(500).optional(),
  isAdopted: z.boolean().default(false),
  metadata: z.record(z.any()).optional(),
});

export type MemberInput = z.infer<typeof memberSchema>;

/**
 * Member search/filter schema
 */
export const memberFilterSchema = z.object({
  search: z.string().optional(),
  gender: z.enum(['male', 'female']).optional(),
  isAlive: z.boolean().optional(),
  maritalStatus: z.enum(['single', 'married', 'divorced', 'widowed']).optional(),
  birthYearFrom: z.number().int().min(1800).max(2100).optional(),
  birthYearTo: z.number().int().min(1800).max(2100).optional(),
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(100).default(10),
});

export type MemberFilterInput = z.infer<typeof memberFilterSchema>;

/**
 * Bulk import members schema
 */
export const bulkImportMembersSchema = z.object({
  members: z.array(memberSchema).min(1, 'At least one member is required'),
});

export type BulkImportMembersInput = z.infer<typeof bulkImportMembersSchema>;
