import { z } from "zod";

export const passwordSchema = z
  .string()
  .min(8, "Password must be atleast 8 characters long")
  .regex(/[a-zA-Z]/, { message: "Password must contain at least one letter" })
  .regex(/\d/, { message: "Password must contain at least one number" });
