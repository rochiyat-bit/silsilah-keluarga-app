import { z } from 'zod';

/**
 * Update user profile schema
 */
export const updateProfileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Invalid email address'),
  image: z.string().url().optional().or(z.literal('')),
});

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;

/**
 * Update user role schema (admin only)
 */
export const updateUserRoleSchema = z.object({
  userId: z.string().uuid('Invalid user ID'),
  role: z.enum(['admin', 'editor', 'viewer'], {
    required_error: 'Role is required',
  }),
});

export type UpdateUserRoleInput = z.infer<typeof updateUserRoleSchema>;

/**
 * Remove user from family schema (admin only)
 */
export const removeUserFromFamilySchema = z.object({
  userId: z.string().uuid('Invalid user ID'),
});

export type RemoveUserFromFamilyInput = z.infer<typeof removeUserFromFamilySchema>;
