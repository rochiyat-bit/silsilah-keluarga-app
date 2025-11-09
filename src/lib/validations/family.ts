import { z } from 'zod';

/**
 * Create/Update family schema
 */
export const familySchema = z.object({
  name: z.string().min(2, 'Family name must be at least 2 characters').max(100),
  description: z.string().max(1000).optional(),
  settings: z.object({
    allowPublicView: z.boolean().default(false),
    defaultTreeLayout: z.enum(['horizontal', 'vertical']).default('horizontal'),
    theme: z.enum(['light', 'dark']).default('light'),
  }).optional(),
});

export type FamilyInput = z.infer<typeof familySchema>;

/**
 * Update family settings schema
 */
export const familySettingsSchema = z.object({
  allowPublicView: z.boolean(),
  defaultTreeLayout: z.enum(['horizontal', 'vertical']),
  theme: z.enum(['light', 'dark']),
});

export type FamilySettingsInput = z.infer<typeof familySettingsSchema>;
