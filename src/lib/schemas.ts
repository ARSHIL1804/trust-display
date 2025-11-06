import { z } from "zod";
import { TestimonialType } from "./enums";
export const createUserSchema = z
    .object({
        name: z
            .string()
            .min(3, "Name must be longer than 3 characters")
            .max(24, "Name must not be longer than 24 characters"),
        email: z.string().email("Invalid email"),
        password: z.string().min(6, "Password must be at least 6 characters"),
        confirmPassword: z.string().min(6, "Please confirm your password"),
        profileUrl: z.string().url().optional(),
    })
    .refine((data) => data.password === data.confirmPassword, {
        path: ["confirmPassword"],
        message: "Passwords do not match",
    });


export const loginUserSchema = z.object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(1, "Password is required"),
});

export const createTestimonialSchema = z.object({
    authorName: z.string(),
    authorProfilePic: z
        .instanceof(File)
        .optional()
        .refine((file) => file instanceof File, {
            message: "Please upload a valid file",
        }).optional(),
    content: z.string(),
    source: z.string().optional(),
    authorTitle: z.string().optional(),
    authorCompany: z.string().optional(),
    rating: z.number().min(1).max(5).optional(),
    type: z.enum(TestimonialType).default(TestimonialType.TEXT).optional(),
});