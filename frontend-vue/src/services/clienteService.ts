import type { Cliente } from '@/types/cliente'

const API_URL = '/api/clientes'

// GET para obtener la lista de clientes
export async function obtenerClientes(): Promise<Cliente[]> {
  const respuesta = await fetch(API_URL)

  if (!respuesta.ok) {
    throw new Error(`No se pudo obtener la lista de clientes (${respuesta.status})`)
  }

  return respuesta.json()
}
