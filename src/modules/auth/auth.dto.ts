import { z } from 'zod';
import { createZodDto } from 'nestjs-zod';

// Zod schema (runtime validation definition)
export const registerSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(6),
});

// NestJS DTO class (used in controllers)
export class RegisterDto extends createZodDto(registerSchema) {}

// TypeScript type (compile-time usage in services)
export type RegisterInput = z.infer<typeof registerSchema>;
