import type { ClienteInput, ErroresCliente } from '@/types/cliente'

// algo@dominio.ext; el backend hace la validación definitiva
const FORMATO_EMAIL = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[a-z]{2,}$/i

// Valida los datos antes de enviarlos; sin errores devuelve un objeto vacío
export function validarCliente(datos: ClienteInput): ErroresCliente {
  const errores: ErroresCliente = {}
  const email = datos.email.trim()

  if (!datos.nombre_completo.trim()) errores.nombre_completo = ['El nombre completo es requerido']
  if (!email) errores.email = ['El email es requerido']
  else if (!FORMATO_EMAIL.test(email)) errores.email = ['El email no tiene un formato válido']
  if (!datos.empresa.trim()) errores.empresa = ['La empresa es requerida']

  return errores
}
