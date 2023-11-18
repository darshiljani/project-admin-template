import { z } from "zod"
import { MIN_PASSWORD_LENGTH } from "./constants"

export const SignInCredentialsSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email!" }),
  password: z
    .string()
    .min(MIN_PASSWORD_LENGTH, {
      message: `Password should have minimum ${MIN_PASSWORD_LENGTH} characters!`,
    })
    .max(30, { message: "Password cannot be more than 30 characters!" }),
})

export type SignInCredentialsSchemaType = z.infer<
  typeof SignInCredentialsSchema
>
