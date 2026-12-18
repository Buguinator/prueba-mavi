<script setup lang="ts">
  import type { Cliente } from '@/types/cliente'

  defineProps<{ cliente: Cliente }>()
  const emit = defineEmits<{ editar: []; eliminar: [] }>()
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
    <div class="flex gap-4 self-start justify-self-end">
      <button
        type="button"
        :aria-label="`Editar a ${cliente.nombre_completo}`"
        class="cursor-pointer font-medium text-blue-600 underline-offset-4 hover:underline"
        @click="emit('editar')"
      >
        Editar
      </button>
      <button
        type="button"
        :aria-label="`Eliminar a ${cliente.nombre_completo}`"
        class="cursor-pointer font-medium text-red-600 underline-offset-4 hover:underline"
        @click="emit('eliminar')"
      >
        Eliminar
      </button>
    </div>
  </li>
</template>
