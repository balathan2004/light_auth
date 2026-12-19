import * as z from "zod";


const loginSchema = z.object({
    email: z.email("Invalid email address"),
    password: z.string().min(6),
});

const registerSchema = z.object({
    email: z.email("Invalid email address"),
    password: z.string().min(6),
});

export { loginSchema, registerSchema };


