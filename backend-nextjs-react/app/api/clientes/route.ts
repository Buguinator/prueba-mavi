import { connection } from "next/server";
import { z } from "zod";
import { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { clienteSchema } from "@/lib/validations/cliente";

// GET para obtener la lista de clientes
export async function GET() {
  await connection(); // Consulta en cada petición, no durante el build

  const clientes = await prisma.cliente.findMany({
    orderBy: { creado_en: "desc" },
  });

  return Response.json(clientes);
}

// POST para crear un nuevo cliente
export async function POST(request: Request) {
  const body = await request.json().catch(() => null); // JSON mal formado => 400
  const resultado = clienteSchema.safeParse(body);

  if (!resultado.success) {
    const detalles = z.flattenError(resultado.error).fieldErrors;
    return Response.json({ error: "Datos inválidos", detalles }, { status: 400 });
  }

  try {
    const cliente = await prisma.cliente.create({ data: resultado.data });
    return Response.json(cliente, { status: 201 });
  } catch (error) {
    // P2002: se violó la restricción única (email)
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return Response.json(
        { error: "El email ya está registrado" },
        { status: 409 },
      );
    }
    throw error;
  }
}
