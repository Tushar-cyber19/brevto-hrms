import { z } from "zod";

const requiredString = (min = 1) => z.string().min(min, "Required");

const StatusEnum = z.enum(["SELECTED", "ACTIVE", "TERMINATED", "COMPLETED"]);

export const EmployeeSchema = z
  .object({
    first_name: requiredString(2),
    // Last name is optional (can be null/empty). UI may still show validation errors if schema rejects "".
    // Normalize input like "" -> null/undefined by transforming/trimming.
    last_name: z
      .string()
      .transform((v) => v.trim())
      .optional()
      .nullable()
      .transform((v) => (v === "" ? null : v))
      .refine((v) => v == null || v.length >= 2, "Last name must be at least 2 characters"),

    email: z.string().email(),
    phone: requiredString(10),

    college: requiredString(2),
    university: requiredString(2),

    role: requiredString(2),

    // Optional IDs (may be null/empty)
    department_id: z.string().optional().nullable(),
    manager_id: z.string().optional().nullable(),
    intern_code: z.string().optional(),

    // NOTE: stipend represents annual salary for non-intern roles.
    // Allow 0
    stipend: z.coerce.number().finite().min(0),

    // start_date required
    start_date: requiredString(1),
    // end_date optional and can be null/empty
    end_date: z.string().optional().nullable(),

    status: StatusEnum,

    // notes optional and can be null
    notes: z.string().optional().nullable(),
  })
  .refine(
    (data) => {
      const end = data.end_date;
      if (!end) return true;
      const start = new Date(data.start_date);
      const endDate = new Date(end);
      if (Number.isNaN(start.getTime()) || Number.isNaN(endDate.getTime())) return true;
      return endDate.getTime() >= start.getTime();
    },
    "end_date must be greater than or equal to start_date"
  );

export type EmployeeFormData = z.infer<typeof EmployeeSchema>;


