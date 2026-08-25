import { z } from "zod";

export const enquiryTypes = [
  "Life Coaching",
  "Training",
  "Public Speaking",
  "English / Communication",
  "Curriculum / Content Development",
  "Other",
] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(80, "Name is too long."),
  email: z.email("Please enter a valid email address.").max(160, "Email is too long."),
  phone: z.string().trim().max(40, "Phone number is too long.").optional().or(z.literal("")),
  organization: z.string().trim().max(120, "Organisation name is too long.").optional().or(z.literal("")),
  enquiryType: z.enum(enquiryTypes, { error: "Please choose an enquiry type." }),
  message: z.string().trim().min(20, "Please share at least 20 characters.").max(3000, "Message must be under 3,000 characters."),
  website: z.string().max(0, "Spam check failed.").optional().or(z.literal("")),
});

export type ContactInput = z.infer<typeof contactSchema>;
