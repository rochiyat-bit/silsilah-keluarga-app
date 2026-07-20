import { z } from 'zod';

/**
 * Upload photo schema
 */
export const uploadPhotoSchema = z.object({
  memberId: z.string().uuid('Invalid member ID'),
  url: z.string().url('Invalid URL'),
  caption: z.string().max(500).optional(),
  isPrimary: z.boolean().default(false),
});

export type UploadPhotoInput = z.infer<typeof uploadPhotoSchema>;

/**
 * Update photo schema
 */
export const updatePhotoSchema = z.object({
  caption: z.string().max(500).optional(),
  isPrimary: z.boolean().optional(),
});

export type UpdatePhotoInput = z.infer<typeof updatePhotoSchema>;

/**
 * Set primary photo schema
 */
export const setPrimaryPhotoSchema = z.object({
  memberId: z.string().uuid('Invalid member ID'),
  photoId: z.string().uuid('Invalid photo ID'),
});

export type SetPrimaryPhotoInput = z.infer<typeof setPrimaryPhotoSchema>;
