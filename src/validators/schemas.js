const { z } = require('zod');

const registerSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters'),
  email: z.string().trim().toLowerCase().email('Invalid email address'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Za-z]/, 'Password must contain a letter')
    .regex(/[0-9]/, 'Password must contain a number'),
});

const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

const studentBase = {
  firstName: z.string().trim().min(1, 'First name is required'),
  lastName: z.string().trim().min(1, 'Last name is required'),
  email: z.string().trim().toLowerCase().email('Invalid email address'),
  rollNumber: z.string().trim().min(1, 'Roll number is required'),
  course: z.string().trim().min(1, 'Course is required'),
  age: z.number({ invalid_type_error: 'Age must be a number' }).int().min(15, 'Age must be at least 15').max(100, 'Age must be at most 100'),
};

const createStudentSchema = z.object(studentBase);
const updateStudentSchema = z
  .object(studentBase)
  .partial()
  .refine((o) => Object.keys(o).length > 0, { message: 'Provide at least one field to update' });

const idParamSchema = z.object({
  id: z.coerce.number({ invalid_type_error: 'ID must be a number' }).int().positive('ID must be a positive integer'),
});

module.exports = { registerSchema, loginSchema, createStudentSchema, updateStudentSchema, idParamSchema };
