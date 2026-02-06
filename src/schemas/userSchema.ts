import { z } from 'zod';

/**
 * User Schema - Single source of truth for user data structure
 * To add a new field, simply add it here and it will automatically:
 * - Be included in form validation
 * - Appear in the form UI
 * - Be sent to the API
 * - Be type-checked throughout the app
 */
export const userSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  phoneNumber: z
    .string()
    .regex(/^\d{10}$/, 'Phone number must be exactly 10 digits'),
  email: z.string().email('Please enter a valid email address'),
});

// Type inference from schema
export type UserFormData = z.infer<typeof userSchema>;

// User type with ID (for API responses)
export interface User extends UserFormData {
  id: string;
}

/**
 * Field Configuration for Dynamic Form Rendering
 * This allows the form to be generated automatically from the schema
 */
export const userFields = [
  {
    name: 'firstName' as const,
    label: 'First Name',
    type: 'text',
    placeholder: 'Enter first name',
  },
  {
    name: 'lastName' as const,
    label: 'Last Name',
    type: 'text',
    placeholder: 'Enter last name',
  },
  {
    name: 'phoneNumber' as const,
    label: 'Phone Number',
    type: 'tel',
    placeholder: '1234567890',
  },
  {
    name: 'email' as const,
    label: 'Email Address',
    type: 'email',
    placeholder: 'example@email.com',
  },
] as const;
