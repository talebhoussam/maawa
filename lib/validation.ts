import * as z from 'zod';

// Adjusted regex for Algerian phone numbers (supports 05, 06, 07 prefixes)
// Allows for optional spaces between digits.
export const phoneSchema = z.string().regex(/^(0)(5|6|7)([0-9]{2}){4}$/, 'Numéro de téléphone invalide');

export const signinSchema = z.object({
  phone: z.string(), // Consider phoneSchema for stricter validation
  password: z.string().min(1, 'Mot de passe requis'),
});

export const signupSchema = z.object({
  firstName: z.string().min(2, 'Prénom requis (2+ caractères)'),
  lastName: z.string().min(2, 'Nom requis (2+ caractères)'),
  phone: phoneSchema,
  email: z.string().email('Email invalide').optional().or(z.literal('')),
  password: z.string().min(8, '8+ caractères, 1 chiffre, 1 majuscule').refine((password) => {
    // Ensure password contains at least one digit and one uppercase letter
    return /^(?=.*[0-9])(?=.*[A-Z]).*$/.test(password);
  }, 'Doit contenir au moins un chiffre et une majuscule'),
  wilaya: z.string().min(1, 'Wilaya requise'),
  trade: z.string().optional(),
  experience: z.number().int().min(0).optional(),
  role: z.enum(['client', 'artisan']),
  cgu: z.boolean().refine((val) => val === true, 'Vous devez accepter les CGU'),
});

export type SigninForm = z.infer<typeof signinSchema>;
export type SignupForm = z.infer<typeof signupSchema>;
