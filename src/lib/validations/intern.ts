import { z } from "zod";

export const InternSchema = z.object({
  first_name: z.string().min(2),
  last_name: z.string().min(2),

  email: z.email(),

  phone: z.string().min(10),

  college: z.string().min(2),

  university: z.string().min(2),

  role: z.string().min(2),

  department_id: z.string(),

  stipend: z.coerce.number(),

  start_date: z.string(),

  end_date: z.string(),

  status: z.string(),
});

export type InternFormData = z.infer<typeof InternSchema>;