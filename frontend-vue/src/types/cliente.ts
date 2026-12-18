// interface para el objeto Cliente
export interface Cliente {
  id: string
  nombre_completo: string
  email: string
  telefono: string | null
  empresa: string
  // Fechas en formato ISO 8601 (JSON no conserva el tipo Date)
  creado_en: string
  actualizado_en: string
}

// datos que se envían al backend para crear un cliente
export type ClienteInput = Pick<Cliente, 'nombre_completo' | 'email' | 'telefono' | 'empresa'>

// mensajes de validación del backend, agrupados por campo
export type ErroresCliente = Partial<Record<keyof ClienteInput, string[]>>
