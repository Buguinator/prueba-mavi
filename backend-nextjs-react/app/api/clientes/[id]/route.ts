import { z } from "zod";
import { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { clienteSchema } from "@/lib/validations/cliente";

// PUT para actualizar un cliente existente
export async function PUT(
  request: Request,
  { params }: RouteContext<"/api/clientes/[id]">,
) {
  const { id } = await params;
  const body = await request.json().catch(() => null); // JSON mal formado => 400
  const resultado = clienteSchema.safeParse(body);

  if (!resultado.success) {
    const detalles = z.flattenError(resultado.error).fieldErrors;
    return Response.json({ error: "Datos inválidos", detalles }, { status: 400 });
  }

  // PUT reemplaza todo el cliente: si no llega teléfono, se borra
  const data = { ...resultado.data, telefono: resultado.data.telefono ?? null };

  try {
    const cliente = await prisma.cliente.update({ where: { id }, data });
    return Response.json(cliente);
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      // err P2025: cliente no encontrado
      if (error.code === "P2025") {
        return Response.json({ error: "Cliente no encontrado" }, { status: 404 });
      }
      // err P2002: se violó la restricción única (email)
      if (error.code === "P2002") {
        return Response.json(
          { error: "El email ya está registrado" },
          { status: 409 },
        );
      }
    }
    throw error;
  }
}

// DELETE para eliminar un cliente existente
export async function DELETE(
  _request: Request,
  { params }: RouteContext<"/api/clientes/[id]">,
) {
  const { id } = await params;

  try {
    await prisma.cliente.delete({ where: { id } });
    return new Response(null, { status: 204 });
  } catch (error) {
    // P2025: no existe un cliente con ese id
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025"
    ) {
      return Response.json({ error: "Cliente no encontrado" }, { status: 404 });
    }
    throw error;
  }
}
