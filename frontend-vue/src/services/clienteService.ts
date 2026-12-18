import type { Cliente, ClienteInput, ErroresCliente } from '@/types/cliente'

const API_URL = '/api/clientes'

// GET para obtener la lista de clientes
export async function obtenerClientes(): Promise<Cliente[]> {
  const respuesta = await fetch(API_URL)

  if (!respuesta.ok) {
    throw new Error(`No se pudo obtener la lista de clientes (${respuesta.status})`)
  }

  return respuesta.json()
}

// Error de validación con los mensajes de cada campo
export class ErrorValidacion extends Error {
  detalles: ErroresCliente

  constructor(detalles: ErroresCliente) {
    super('Datos inválidos')
    this.detalles = detalles
  }
}

// POST para crear un nuevo cliente
export async function crearCliente(datos: ClienteInput): Promise<Cliente> {
  const respuesta = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datos),
  })

  if (respuesta.ok) return respuesta.json()

  const cuerpo = await respuesta.json().catch(() => null)

  // 400: datos inválidos, 409: el email ya está registrado
  if (respuesta.status === 400 && cuerpo?.detalles) throw new ErrorValidacion(cuerpo.detalles)
  if (respuesta.status === 409) {
    throw new ErrorValidacion({ email: [cuerpo?.error ?? 'El email ya está registrado'] })
  }

  throw new Error(`No se pudo crear el cliente (${respuesta.status})`)
}
