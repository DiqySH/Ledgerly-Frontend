import type { loginSchema } from "@/schemas/login";
import type { signupSchema } from "@/schemas/signup";
import z from "zod";

export type LoginData = z.infer<typeof loginSchema>;

export type SignupData = z.infer<typeof signupSchema>;
