import { z } from "zod";

// The same rules the server applies, so mistakes are shown before sending. The server still checks everything.
export const usernameRule = z
  .string()
  .trim()
  .toLowerCase()
  .regex(/^[a-z0-9_]{3,20}$/, "Use 3 to 20 letters, numbers or underscores");

export const passwordRule = z
  .string()
  .min(10, "Use at least 10 characters")
  .max(128, "Use at most 128 characters")
  .refine(
    (value) => /[a-z]/i.test(value) && /\d/.test(value),
    "Use letters and at least one number",
  );

export const loginSchema = z.object({
  identifier: z.string().trim().min(1, "Enter your username or email"),
  password: z.string().min(1, "Enter your password"),
});

export const registerSchema = z.object({
  username: usernameRule,
  email: z.string().trim().toLowerCase().pipe(z.email("Enter a valid email")),
  password: passwordRule,
});

export const forgotSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email("Enter a valid email")),
});

export const resetSchema = z.object({ password: passwordRule });

export type LoginForm = z.infer<typeof loginSchema>;
export type RegisterForm = z.infer<typeof registerSchema>;
