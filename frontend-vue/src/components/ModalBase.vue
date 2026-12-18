<script setup lang="ts">
  import { onMounted, useId, useTemplateRef } from 'vue'

  // bloqueado: evita cerrar con Escape mientras hay una operación en curso
  const props = defineProps<{ titulo: string; bloqueado?: boolean }>()
  const emit = defineEmits<{ cerrar: [] }>()

  const tituloId = useId()
  const dialogo = useTemplateRef('dialogo')

  // showModal() centra el modal, atrapa el foco y permite cerrar con Escape
  onMounted(() => dialogo.value?.showModal())

  function alCancelar(evento: Event) {
    if (props.bloqueado) evento.preventDefault()
  }

  // Cerrar el <dialog> devuelve el foco al botón que lo abrió y emite "cerrar"
  defineExpose({ cerrar: () => dialogo.value?.close() })
</script>

<template>
  <dialog
    ref="dialogo"
    :aria-labelledby="tituloId"
    class="m-auto w-[calc(100%-3rem)] max-w-md rounded-lg bg-white p-6 text-neutral-900 shadow-xl backdrop:bg-black/40"
    @cancel="alCancelar"
    @close="emit('cerrar')"
  >
    <h2 :id="tituloId" class="text-lg font-semibold">{{ titulo }}</h2>
    <slot />
  </dialog>
</template>
