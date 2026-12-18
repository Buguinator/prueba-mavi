<script setup lang="ts">
  import { reactive, ref, useTemplateRef } from 'vue'
  import ModalBase from '@/components/ModalBase.vue'
  import { actualizarCliente, crearCliente, ErrorValidacion } from '@/services/clienteService'
  import type { Cliente, ErroresCliente } from '@/types/cliente'
  import { validarCliente } from '@/validations/cliente'

  // con cliente: modo edición; sin cliente: modo creación
  const props = defineProps<{ cliente?: Cliente }>()

  // emitir eventos para que el componente padre pueda reaccionar a los eventos del modal
  const emit = defineEmits<{ guardado: []; cerrar: [] }>()

  const campos = [
    { nombre: 'nombre_completo', etiqueta: 'Nombre completo', tipo: 'text', autocompletar: 'name', requerido: true },
    { nombre: 'email', etiqueta: 'Email', tipo: 'email', autocompletar: 'email', requerido: true },
    { nombre: 'telefono', etiqueta: 'Teléfono (opcional)', tipo: 'tel', autocompletar: 'tel', requerido: false },
    { nombre: 'empresa', etiqueta: 'Empresa', tipo: 'text', autocompletar: 'organization', requerido: true },
  ] as const

  const modal = useTemplateRef('modal')
  const formulario = reactive({
    nombre_completo: props.cliente?.nombre_completo ?? '',
    email: props.cliente?.email ?? '',
    telefono: props.cliente?.telefono ?? '',
    empresa: props.cliente?.empresa ?? '',
  })
  const errores = ref<ErroresCliente>({})
  const errorGeneral = ref('')
  const guardando = ref(false)

  // función para guardar el cliente (crear o actualizar)
  async function guardar() {
    if (guardando.value) return

    const datos = { ...formulario, telefono: formulario.telefono.trim() || null }

    errorGeneral.value = ''
    errores.value = validarCliente(datos)
    if (Object.keys(errores.value).length > 0) return

    guardando.value = true

    try {
      if (props.cliente) {
        await actualizarCliente(props.cliente.id, datos)
      } else {
        await crearCliente(datos)
      }

      emit('guardado')
      modal.value?.cerrar()
    } catch (e) {
      if (e instanceof ErrorValidacion) {
        errores.value = e.detalles
      } else {
        console.error(e)
        errorGeneral.value = 'No se pudo guardar el cliente. Inténtalo de nuevo.'
      }
    } finally {
      guardando.value = false
    }
  }
</script>

<template>
  <ModalBase
    ref="modal"
    :titulo="cliente ? 'Editar cliente' : 'Crear cliente'"
    :bloqueado="guardando"
    @cerrar="emit('cerrar')"
  >
    <!-- novalidate: los mensajes los muestra validarCliente, no el navegador -->
    <form class="mt-5 space-y-4" novalidate @submit.prevent="guardar">
      <!-- Campos -->
      <div v-for="campo in campos" :key="campo.nombre">
        <label :for="campo.nombre" class="block text-sm font-medium text-neutral-700">
          {{ campo.etiqueta }}
        </label>
        <input
          :id="campo.nombre"
          v-model="formulario[campo.nombre]"
          :name="campo.nombre"
          :type="campo.tipo"
          :autocomplete="campo.autocompletar"
          :required="campo.requerido"
          :aria-invalid="!!errores[campo.nombre]"
          :aria-describedby="errores[campo.nombre] ? `${campo.nombre}-error` : undefined"
          class="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900 aria-invalid:border-red-600"
        />
        <p
          v-if="errores[campo.nombre]"
          :id="`${campo.nombre}-error`"
          role="alert"
          class="mt-1 text-sm text-red-600"
        >
          {{ errores[campo.nombre]?.[0] }}
        </p>
      </div>

      <!-- Error general -->
      <p v-if="errorGeneral" role="alert" class="text-sm text-red-600">{{ errorGeneral }}</p>

      <!-- Acciones -->
      <div class="flex justify-end gap-3 pt-2">
        <button
          type="button"
          :disabled="guardando"
          class="cursor-pointer rounded-md px-4 py-2 text-sm font-medium text-neutral-600 hover:bg-neutral-100 disabled:cursor-default disabled:opacity-50"
          @click="modal?.cerrar()"
        >
          Cancelar
        </button>
        <button
          type="submit"
          :disabled="guardando"
          class="cursor-pointer rounded-md bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-700 disabled:cursor-default disabled:opacity-50"
        >
          {{ guardando ? 'Guardando…' : 'Guardar' }}
        </button>
      </div>
    </form>
  </ModalBase>
</template>
