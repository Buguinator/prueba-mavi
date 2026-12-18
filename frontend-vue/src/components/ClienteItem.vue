<script setup lang="ts">
  import type { Cliente } from '@/types/cliente'

  defineProps<{ cliente: Cliente }>()
</script>

<template>
  <li>
    <span >
      <span class="sr-only">Nombre: </span>{{ cliente.nombre_completo }}
    </span>
    <span><span class="sr-only">Email: </span>{{ cliente.email }}</span>
    <span class="tabular-nums">
      <span class="sr-only">Teléfono: </span>{{ cliente.telefono || '—' }}
    </span>
    <span><span class="sr-only">Empresa: </span>{{ cliente.empresa }}</span>
  </li>
</template>
