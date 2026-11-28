import { z } from "zod";

import { services } from "@/data/services";

/** Shared by the browser form and the /api/inquiry route so the rules cannot drift. */
export const serviceOptions = [
  ...services.map((service) => ({ value: service.slug, label: service.name })),
  { value: "not-sure", label: "Not sure yet" },
];

export const budgetOptions = [
  { value: "under-5k", label: "Under US$5,000" },
  { value: "5k-15k", label: "US$5,000 - 15,000" },
  { value: "15k-50k", label: "US$15,000 - 50,000" },
  { value: "over-50k", label: "Over US$50,000" },
  { value: "undecided", label: "Not decided yet" },
];

const serviceValues = serviceOptions.map((option) => option.value);
const budgetValues = ["", ...budgetOptions.map((option) => option.value)];

export const inquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name").max(100, "Please keep this under 100 characters"),
  email: z.string().trim().max(160, "That email address is too long").pipe(z.email("Enter a valid email address")),
  company: z.string().trim().max(120, "Please keep this under 120 characters"),
  phone: z
    .string()
    .trim()
    .max(30, "Please keep this under 30 characters")
    .refine((value) => value === "" || /^\+?[\d\s().-]{7,}$/.test(value), "Enter a valid phone number"),
  service: z.string().refine((value) => serviceValues.includes(value), "Choose the service you're interested in"),
  budget: z.string().refine((value) => budgetValues.includes(value), "Choose a budget range from the list"),
  message: z
    .string()
    .trim()
    .min(20, "Tell us a little more (at least 20 characters)")
    .max(4000, "Please keep this under 4,000 characters"),
});

export type InquiryInput = z.infer<typeof inquirySchema>;

/** Anti-spam fields sent alongside the visible form values. */
export const inquiryRequestSchema = inquirySchema.extend({
  /** Honeypot: hidden from people, tempting to bots. Must stay empty. */
  website: z.string().max(0),
  /** Milliseconds between the form appearing and being submitted. */
  elapsedMs: z.number().int().nonnegative(),
});

export type InquiryRequest = z.infer<typeof inquiryRequestSchema>;
