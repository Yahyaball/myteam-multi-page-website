import z from "zod";

export const contactSchema = z.object({
  name: z.string().min(1, "This field is required"),
  email: z.email({
    error: (iss) => {
      if (!iss.input) {
        return "This field is required";
      }
      return "Please use a valid email address";
    },
  }),
  company: z.string().min(1, "This field is required"),
  title: z.string().min(1, "This field is required"),
  message: z.string().min(1, "This field is required"),
});

export type ContactInput = z.infer<typeof contactSchema>;
