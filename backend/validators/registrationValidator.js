
import { z } from "zod";

export const registrationSchema = z.object({

  fullName: z.string()
    .trim()
    .min(3, "Name must be at least 3 characters")
    .max(100),

  fatherName: z.string()
    .trim()
    .min(3, "Father name is required"),

  mobile: z.string()
    .regex(/^[6-9]\d{9}$/, "Invalid mobile number"),

  email: z.string()
    .trim()
    .email("Invalid email address"),

  businessName: z.string().max(150).optional(),

  gstNumber: z.string()
    .optional()
    .refine(
      value => !value || /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(value.toUpperCase()),
      "Invalid GST number"
    ),

  panNumber: z.string()
    .optional()
    .refine(
      value => !value || /^[A-Z]{5}[0-9]{4}[A-Z]$/.test(value.toUpperCase()),
      "Invalid PAN number"
    ),

  address: z.string().min(5, "Address is required"),

  locality: z.string().min(2, "Locality is required"),

  city: z.string().min(2, "City is required"),

  district: z.string().min(2, "District is required"),

  state: z.string().min(2, "State is required"),

  pinCode: z.string()
    .regex(/^[0-9]{6}$/, "Invalid PIN code"),

  businessType: z.string().optional(),

  registrationPurpose: z.string()
    .min(3, "Registration purpose is required")

});

export const updateRegistrationSchema = registrationSchema.partial();