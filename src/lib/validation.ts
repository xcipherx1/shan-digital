import { z } from "zod";

/** Shared between the lead forms (client) and /api/lead (server). */

/** Honeypot: must stay empty. Bots fill it, humans never see it. */
const company = z.string().max(0).optional().or(z.literal(""));

export const auditLeadSchema = z.object({
  type: z.literal("audit"),
  name: z.string().min(2, "Please enter your name").max(100),
  email: z.email("Please enter a valid email"),
  business: z.string().min(2, "Please enter your business name").max(120),
  website: z.string().max(200).optional().or(z.literal("")),
  location: z.string().min(2, "Where do you operate?").max(120),
  company,
});

export const callLeadSchema = z.object({
  type: z.literal("call"),
  name: z.string().min(2, "Please enter your name").max(100),
  email: z.email("Please enter a valid email"),
  phone: z.string().min(7, "Please enter a phone number").max(30),
  goal: z.string().min(2, "Tell us what you want to achieve").max(1000),
  company,
});

/** One field that takes either an email or a phone number. */
export const contactField = z
  .string()
  .trim()
  .max(120)
  .refine((v) => z.email().safeParse(v).success || /^\+?[\d\s()-]{10,20}$/.test(v), "Enter an email or a phone number");

/** The tap-through visibility check. Answers arrive as the gaps the visitor admitted to. */
export const checkLeadSchema = z.object({
  type: z.literal("check"),
  trade: z.string().min(2).max(60),
  town: z.string().min(2, "Which town?").max(80),
  score: z.number().int().min(0).max(100),
  gaps: z.array(z.string().max(80)).max(10),
  contact: contactField,
  business: z.string().max(120).optional().or(z.literal("")),
  company,
});

export const callbackLeadSchema = z.object({
  type: z.literal("callback"),
  phone: z.string().trim().regex(/^\+?[\d\s()-]{10,20}$/, "Enter a phone number"),
  when: z.string().min(2).max(40),
  about: z.string().max(60).optional().or(z.literal("")),
  name: z.string().max(100).optional().or(z.literal("")),
  company,
});

export const leadSchema = z.discriminatedUnion("type", [auditLeadSchema, callLeadSchema, checkLeadSchema, callbackLeadSchema]);

export type Lead = z.infer<typeof leadSchema>;

/** The visitor's email, if the lead has one: replies and confirmations go here. */
export function leadEmail(lead: Lead): string | undefined {
  if (lead.type === "audit" || lead.type === "call") return lead.email;
  if (lead.type === "check" && z.email().safeParse(lead.contact).success) return lead.contact;
  return undefined;
}
