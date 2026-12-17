import { z } from "zod";
import { contactSchema } from "@/lib/contact-schema";

/** Web3Forms' standard file uploader accepts one file of up to 5 MB, on paid plans only. */
export const MAX_RESUME_BYTES = 5 * 1024 * 1024;

const isPdf = (file: File) => file.type === "application/pdf" || /\.pdf$/i.test(file.name);

const isDriveLink = (value: string) => {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && ["drive.google.com", "docs.google.com"].includes(url.hostname);
  } catch {
    return false;
  }
};

const resumeFile = z
  .custom<FileList | undefined>()
  .optional()
  .refine((files) => !files?.[0] || isPdf(files[0]), "Upload your resume as a PDF file. Other formats are not accepted.")
  .refine((files) => !files?.[0] || files[0].size <= MAX_RESUME_BYTES, "The PDF must be 5 MB or smaller.");

/**
 * `uploads` says whether the Web3Forms plan accepts attachments. Without it,
 * a Google Drive link is the only way to share a resume.
 */
export function careerSchema(uploads: boolean) {
  return z
    .object({
      name: contactSchema.shape.name,
      phone: contactSchema.shape.phone,
      email: contactSchema.shape.email,
      location: z.string().trim().min(2, "Enter your town or city").max(100, "Use 100 characters or fewer"),
      resumeFile,
      resumeLink: z
        .string()
        .trim()
        .max(500, "Use 500 characters or fewer")
        .refine(
          (v) => v === "" || isDriveLink(v),
          "Enter a full Google Drive link, starting with https://drive.google.com/",
        ),
      /** Honeypot: hidden from people, ticked by bots. Web3Forms rejects it when ticked. */
      botcheck: z.boolean().optional(),
    })
    .refine((v) => (uploads && v.resumeFile?.[0]) || v.resumeLink, {
      path: [uploads ? "resumeFile" : "resumeLink"],
      message: uploads
        ? "Upload your resume as a PDF or add a Google Drive link to it"
        : "Add a Google Drive link to your resume",
      // Check this alongside the other fields, not only once they are valid.
      when: () => true,
    });
}

export type CareerValues = z.infer<ReturnType<typeof careerSchema>>;
