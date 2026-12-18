<script setup lang="ts">
  import { ref, useTemplateRef } from 'vue'
  import ModalBase from '@/components/ModalBase.vue'
  import { eliminarCliente } from '@/services/clienteService'
  import type { Cliente } from '@/types/cliente'

  const props = defineProps<{ cliente: Cliente }>()
  const emit = defineEmits<{ eliminado: []; cerrar: [] }>()

  const modal = useTemplateRef('modal')
  const eliminando = ref(false)
  const error = ref(false)

  async function eliminar() {
    if (eliminando.value) return

    eliminando.value = true
    error.value = false

    try {
      await eliminarCliente(props.cliente.id)
      emit('eliminado')
      modal.value?.cerrar()
    } catch (e) {
      console.error(e)
      error.value = true
    } finally {
      eliminando.value = false
    }
  }
</script>

<template>
  <ModalBase ref="modal" titulo="Eliminar cliente" :bloqueado="eliminando" @cerrar="emit('cerrar')">
    <p class="mt-3 text-sm wrap-anywhere text-neutral-600">
      ¿Seguro que quieres eliminar a
      <strong class="font-medium text-neutral-900">{{ cliente.nombre_completo }}</strong>? Esta
      acción no se puede deshacer.
    </p>

    <!-- Error -->
    <p v-if="error" role="alert" class="mt-3 text-sm text-red-600">
      No se pudo eliminar el cliente. Inténtalo de nuevo.
    </p>

    <!-- Acciones -->
    <div class="mt-6 flex justify-end gap-3">
      <button
        type="button"
        :disabled="eliminando"
        class="cursor-pointer rounded-md px-4 py-2 text-sm font-medium text-neutral-600 bg-neutral-100 hover:bg-neutral-200 disabled:cursor-default disabled:opacity-50"
        @click="modal?.cerrar()"
      >
        Cancelar
      </button>
      <button
        type="button"
        :disabled="eliminando"
        class="cursor-pointer rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:cursor-default disabled:opacity-50"
        @click="eliminar"
      >
        {{ eliminando ? 'Eliminando…' : 'Eliminar' }}
      </button>
    </div>
  </ModalBase>
</template>
