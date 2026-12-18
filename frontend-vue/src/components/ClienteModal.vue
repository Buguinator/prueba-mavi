<script setup lang="ts">
  import { onMounted, reactive, ref, useTemplateRef } from 'vue'
  import { actualizarCliente, crearCliente, ErrorValidacion } from '@/services/clienteService'
  import type { Cliente, ErroresCliente } from '@/types/cliente'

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

  const dialogo = useTemplateRef('dialogo')
  const formulario = reactive({
    nombre_completo: props.cliente?.nombre_completo ?? '',
    email: props.cliente?.email ?? '',
    telefono: props.cliente?.telefono ?? '',
    empresa: props.cliente?.empresa ?? '',
  })
  const errores = ref<ErroresCliente>({})
  const errorGeneral = ref('')
  const guardando = ref(false)

  // showModal() centra el modal, atrapa el foco y permite cerrar con Escape
  onMounted(() => dialogo.value?.showModal())

  // función para guardar el cliente (crear o actualizar)
  async function guardar() {
    if (guardando.value) return

    guardando.value = true
    errores.value = {}
    errorGeneral.value = ''

    try {
      const datos = { ...formulario, telefono: formulario.telefono.trim() || null }

      if (props.cliente) {
        await actualizarCliente(props.cliente.id, datos)
      } else {
        await crearCliente(datos)
      }

      emit('guardado')
      dialogo.value?.close()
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

  // evita cerrar con Escape mientras se guarda
  function alCancelar(evento: Event) {
    if (guardando.value) evento.preventDefault()
  }
</script>

<template>
  <dialog
    ref="dialogo"
    aria-labelledby="titulo-modal"
    class="m-auto w-[calc(100%-3rem)] max-w-md rounded-lg bg-white p-6 text-neutral-900 shadow-xl backdrop:bg-black/40"
    @cancel="alCancelar"
    @close="emit('cerrar')"
  >
    <h2 id="titulo-modal" class="text-lg font-semibold">
      {{ cliente ? 'Editar cliente' : 'Crear cliente' }}
    </h2>

    <form class="mt-5 space-y-4" @submit.prevent="guardar">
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
          @click="dialogo?.close()"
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
  </dialog>
</template>
