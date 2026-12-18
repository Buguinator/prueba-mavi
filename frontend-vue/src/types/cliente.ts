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
