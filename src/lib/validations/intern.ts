import { z } from "zod";

const requiredString = (min = 1) => z.string().min(min, "Required");

export const InternSchema = z
  .object({
    first_name: requiredString(2),
    last_name: requiredString(2),

    email: z.string().email(),
    phone: requiredString(10),

    college: requiredString(2),
    university: requiredString(2),

    role: requiredString(2),

    // Optional for now (your request)
    department_id: z.string().optional(),

    // Required
    stipend: z.coerce.number().finite().positive(),

    start_date: requiredString(1),
    end_date: requiredString(1),

    status: requiredString(1),

    // Optional fields
    manager_id: z.string().optional(),
    intern_code: z.string().optional(), // usually generated
    notes: z.string().optional(),
  })
  .refine((data) => {
    if (!data.start_date || !data.end_date) return true;
    const start = new Date(data.start_date);
    const end = new Date(data.end_date);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return true;
    return end.getTime() >= start.getTime();
  }, "end_date must be greater than or equal to start_date");

export type InternFormData = z.infer<typeof InternSchema>;

