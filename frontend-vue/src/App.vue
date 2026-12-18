<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'
import ClienteModal from '@/components/ClienteModal.vue'
import ClientesTabla from '@/components/ClientesTabla.vue'

const modalAbierto = ref(false)
const tabla = useTemplateRef('tabla')
</script>

<template>
  <main class="flex min-h-screen items-center justify-center bg-white px-6 py-12">
    <section class="w-full max-w-4xl">
      <header class="mb-6 flex items-center justify-between gap-4">
        <h1 class="text-xl font-semibold text-neutral-900">Clientes</h1>
        <button
          type="button"
          class="cursor-pointer rounded-md bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-700"
          @click="modalAbierto = true"
        >
          Crear cliente
        </button>
      </header>

      <ClientesTabla ref="tabla" />
    </section>

    <ClienteModal
      v-if="modalAbierto"
      @creado="tabla?.cargarClientes()"
      @cerrar="modalAbierto = false"
    />
  </main>
</template>
