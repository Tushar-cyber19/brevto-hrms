import { z } from "zod";

const requiredString = (min = 1) => z.string().min(min, "Required");

export const EmployeeSchema = z
  .object({
    first_name: requiredString(2),
    last_name: requiredString(2),

    email: z.string().email(),
    phone: requiredString(10),

    college: requiredString(2),
    university: requiredString(2),

    role: requiredString(2),

    // Optional for now
    department_id: z.string().optional(),
    manager_id: z.string().optional(),
    intern_code: z.string().optional(),

    // NOTE: stipend represents annual salary for non-intern roles.
    stipend: z.coerce.number().finite().positive(),

    start_date: requiredString(1),
    // optional for non-active records
    end_date: z.string().optional(),


    status: requiredString(1),

    notes: z.string().optional(),
  })
  .refine(
    (data) => {
      if (!data.end_date) return true;
      const start = new Date(data.start_date);
      const end = new Date(data.end_date);
      if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return true;
      return end.getTime() >= start.getTime();
    },
    "end_date must be greater than or equal to start_date"
  );

export type EmployeeFormData = z.infer<typeof EmployeeSchema>;

