import { z } from "zod";

// esquema de validacion de un cliente, antes de enviarlo a la base de datos
export const clienteSchema = z.object({
  nombre_completo: z
    .string("El nombre completo es requerido")
    .trim()
    .min(1, "El nombre completo es requerido"),
  email: z
    .string("El email es requerido")
    .trim()
    .toLowerCase()
    .pipe(z.email("El email no tiene un formato válido")),
  telefono: z.string("El teléfono debe ser texto").trim().optional(),
  empresa: z
    .string("La empresa es requerida")
    .trim()
    .min(1, "La empresa es requerida"),
});

export type ClienteInput = z.infer<typeof clienteSchema>;
