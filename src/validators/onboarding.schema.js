import { z } from "zod";

export const onboardingSchema = z.object({
  company_name: z.string().min(2),
  owner_name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional().nullable(),
  whatsapp: z.string().optional().nullable(),
  country_code: z.string().max(10).optional().nullable(),
  sector: z.string().min(2),
  activity_summary: z.string().max(2000).optional().nullable(),

  agents_count: z.number().int().min(0).default(0),
  zones_count: z.number().int().min(0).default(0),
  points_count: z.number().int().min(0).default(0),

  has_supervisors: z.boolean().default(false),
  network_mode: z.string().default("single_zone"),

  workspace_name: z.string().optional().nullable(),
  workspace_slug: z.string().optional().nullable(),

  admin_full_name: z.string().optional().nullable(),
  admin_email: z.string().email().optional().nullable(),
  admin_phone: z.string().optional().nullable(),

  preferred_currency: z.string().default("XOF"),
  preferred_language: z.string().default("fr"),

  needs_json: z.record(z.any()).default({}),
  setup_json: z.record(z.any()).default({}),
  metadata_json: z.record(z.any()).default({}),

  logo_url: z.preprocess(
  (value) => (value === "" ? null : value),
  z.string().url().nullable().optional()
),
  logo_path: z.string().optional().nullable(),
  logo_public_id: z.string().optional().nullable(),

  zones: z
    .array(
      z.object({
        zone_name: z.string().min(1),
        position: z.number().int().min(0).optional(),
      })
    )
    .optional()
    .default([]),
});

export const decisionSchema = z.object({
  decision: z.enum(["pilot", "plan"]),
  notes: z.string().max(2000).optional().nullable(),
});