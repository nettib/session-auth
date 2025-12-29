import { z } from "zod";

const userSchema = z.object({
  name: z.string().min(2, "Name should contain at least two characters"),
  email: z.email("Invalid email address"),
  username: z
    .string()
    .min(4, "Username should contain at least two characters")
    .regex(
      /^[a-zA-Z0-9_]+$/,
      "Username can only contain letters, numbers, and underscores"
    ),
  password: z
    .string()
    .min(8, "Password should contain at least two charcters")
    .refine(
      (val) => /[A-Z]/.test(val),
      "Password must contain at least one uppercase letter"
    )
    .refine(
      (val) => /[a-z]/.test(val),
      "Password must contain at least one lowercase letter"
    )
    .refine(
      (val) => /[0-9]/.test(val),
      "Password must contain at least one number"
    )
    .refine(
      (val) => /[!@#$%^&*]/.test(val),
      "Password must contain at least one special character (!@#$%^&*)"
    ),
});

export default userSchema;
