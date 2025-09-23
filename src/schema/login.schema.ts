import * as z from "zod";

export const loginSchema = z.object({
 

  email: z.string()
    .email("invalid email format")
    .nonempty("this field can't be empty"),

  password: z.string()
    .nonempty("this field can't be empty")
    .min(6, "min length is 6 chars"),


})

export type loginSchemaType = z.infer < typeof loginSchema>