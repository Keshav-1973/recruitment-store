import { z } from "zod";

const maxFileSize = 5 * 1024 * 1024;
const acceptedResumeTypes = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

export const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Please enter a valid email."),
  phone: z
    .string()
    .min(10, "Please enter a valid phone number.")
    .max(20, "Phone number is too long."),
  subject: z.string().min(2, "Please add a subject."),
  message: z.string().min(10, "Please add a short message."),
});

export const footerCallbackSchema = z.object({
  email: z.string().email("Please enter a valid email."),
});

export const requestTalentSchema = z.object({
  companyName: z.string().min(2, "Please enter your company name."),
  contactName: z.string().min(2, "Please enter your name."),
  email: z.string().email("Please enter a valid email."),
  phone: z
    .string()
    .min(10, "Please enter a valid phone number.")
    .max(20, "Phone number is too long."),
  roleNeeded: z.string().min(2, "Please enter the role you need."),
  employmentType: z.enum(["Full-time", "Contract", "Temporary", "Temp-to-Hire"]),
  message: z.string().min(10, "Please provide a few details."),
});

export const applySchema = z.object({
  fullName: z.string().min(2, "Please enter your full name."),
  email: z.string().email("Please enter a valid email."),
  phone: z
    .string()
    .min(10, "Please enter a valid phone number.")
    .max(20, "Phone number is too long."),
  linkedIn: z.string().url("Please enter a valid URL.").optional().or(z.literal("")),
  message: z.string().min(10, "Please add a short note."),
  jobSlug: z.string().optional(),
});

export const resumeSubmissionSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name."),
  email: z.string().email("Please enter a valid email."),
  phone: z
    .string()
    .min(10, "Please enter a valid phone number.")
    .max(20, "Phone number is too long."),
  desiredRole: z.string().min(2, "Please enter a target role."),
  location: z.string().min(2, "Please enter your location."),
  message: z.string().optional(),
});

export function validateResumeFile(file: File | null | undefined): string | null {
  if (!file) {
    return "Please upload your resume.";
  }

  if (!acceptedResumeTypes.includes(file.type)) {
    return "Please upload a PDF or DOC file.";
  }

  if (file.size > maxFileSize) {
    return "Resume must be 5MB or smaller.";
  }

  return null;
}

export type ContactInput = z.infer<typeof contactSchema>;
export type FooterCallbackInput = z.infer<typeof footerCallbackSchema>;
export type RequestTalentInput = z.infer<typeof requestTalentSchema>;
export type ApplyInput = z.infer<typeof applySchema>;
export type ResumeSubmissionInput = z.infer<typeof resumeSubmissionSchema>;
