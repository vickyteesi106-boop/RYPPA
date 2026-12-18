import { z } from "zod";

export const organisationTypes = [
  "Individual farmer",
  "Agricultural business",
  "Produce merchant / wholesaler",
  "Food processor",
  "Exporter / aggregator",
  "Other",
] as const;

export const contactMethods = ["email", "phone"] as const;

export const enquirySchema = z
  .object({
    fullName: z.string().trim().min(2, "Enter your full name.").max(120),
    workEmail: z
      .string()
      .trim()
      .min(1, "Enter your work email.")
      .max(200)
      .email("Enter a valid email address."),
    organisation: z
      .string()
      .trim()
      .min(2, "Enter your organisation name.")
      .max(160),
    organisationType: z.enum(organisationTypes, {
      error: "Select an organisation type.",
    }),
    country: z.string().trim().min(2, "Enter your country.").max(100),
    requirements: z
      .string()
      .trim()
      .min(20, "Tell us a little more — at least 20 characters.")
      .max(2000),
    preferredContact: z.enum(contactMethods, {
      error: "Choose how you would like us to contact you.",
    }),
    phone: z.string().trim().max(40).optional().default(""),
  })
  .superRefine((value, ctx) => {
    if (value.preferredContact === "phone" && value.phone.length < 7) {
      ctx.addIssue({
        code: "custom",
        path: ["phone"],
        message: "Enter a phone number so we can reach you.",
      });
    }
  });

export type EnquiryInput = z.infer<typeof enquirySchema>;
