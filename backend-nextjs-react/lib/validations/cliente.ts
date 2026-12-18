import { z } from "zod";

// esquema de validacion de un cliente, antes de enviarlo a la base de datos
export const clienteSchema = z.object({
  nombre_completo: z.string().trim().min(1, "El nombre completo es requerido"),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .pipe(z.email("El email no tiene un formato válido")),
  telefono: z.string().trim().optional(),
  empresa: z.string().trim().min(1, "La empresa es requerida"),
});

export type ClienteInput = z.infer<typeof clienteSchema>;
