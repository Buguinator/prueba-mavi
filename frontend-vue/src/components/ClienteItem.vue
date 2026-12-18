<script setup lang="ts">
  import type { Cliente } from '@/types/cliente'

  defineProps<{ cliente: Cliente }>()
  const emit = defineEmits<{ editar: [] }>()
</script>

<template>
  <li class="grid grid-cols-clientes gap-x-6 py-3 wrap-anywhere text-neutral-600">
    <span >
      <span class="sr-only">Nombre: </span>{{ cliente.nombre_completo }}
    </span>
    <span><span class="sr-only">Email: </span>{{ cliente.email }}</span>
    <span class="tabular-nums">
      <span class="sr-only">Teléfono: </span>{{ cliente.telefono || '—' }}
    </span>
    <span><span class="sr-only">Empresa: </span>{{ cliente.empresa }}</span>
    <button
      type="button"
      :aria-label="`Editar a ${cliente.nombre_completo}`"
      class="cursor-pointer self-start justify-self-end font-medium text-neutral-900 underline-offset-4 hover:underline"
      @click="emit('editar')"
    >
      Editar
    </button>
  </li>
</template>
