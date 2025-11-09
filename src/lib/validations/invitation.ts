import { z } from 'zod';

/**
 * Create invitation schema
 */
export const createInvitationSchema = z.object({
  email: z.string().email('Invalid email address'),
  role: z.enum(['admin', 'editor', 'viewer'], {
    required_error: 'Role is required',
  }).default('viewer'),
});

export type CreateInvitationInput = z.infer<typeof createInvitationSchema>;

/**
 * Accept invitation schema
 */
export const acceptInvitationSchema = z.object({
  token: z.string().min(1, 'Token is required'),
});

export type AcceptInvitationInput = z.infer<typeof acceptInvitationSchema>;

/**
 * Reject invitation schema
 */
export const rejectInvitationSchema = z.object({
  token: z.string().min(1, 'Token is required'),
});

export type RejectInvitationInput = z.infer<typeof rejectInvitationSchema>;
