<script setup lang="ts">
import ClientesTabla from '@/components/ClientesTabla.vue'
</script>

<template>
  <main class="flex min-h-screen items-center justify-center bg-white px-6 py-12">
    <section class="w-full max-w-4xl">
      <h1 class="mb-6 text-xl font-semibold text-neutral-900">Clientes</h1>
      <ClientesTabla />
    </section>
  </main>
</template>
