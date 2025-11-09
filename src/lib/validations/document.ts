import { z } from 'zod';

/**
 * Upload document schema
 */
export const uploadDocumentSchema = z.object({
  memberId: z.string().uuid('Invalid member ID'),
  type: z.enum(['birth_certificate', 'marriage_certificate', 'death_certificate', 'other'], {
    required_error: 'Document type is required',
  }),
  url: z.string().url('Invalid URL'),
  description: z.string().max(500).optional(),
});

export type UploadDocumentInput = z.infer<typeof uploadDocumentSchema>;

/**
 * Update document schema
 */
export const updateDocumentSchema = z.object({
  type: z.enum(['birth_certificate', 'marriage_certificate', 'death_certificate', 'other']).optional(),
  description: z.string().max(500).optional(),
});

export type UpdateDocumentInput = z.infer<typeof updateDocumentSchema>;
