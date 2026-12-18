import { connection } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  await connection(); // Consulta en cada petición, no durante el build

  const clientes = await prisma.cliente.findMany({
    orderBy: { creado_en: "desc" },
  });

  return Response.json(clientes);
}
