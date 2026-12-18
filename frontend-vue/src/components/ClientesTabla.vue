<script setup lang="ts">
  import { onMounted, ref } from 'vue'
  import ClienteItem from '@/components/ClienteItem.vue'
  import { obtenerClientes } from '@/services/clienteService'
  import type { Cliente } from '@/types/cliente'

  const emit = defineEmits<{ editar: [cliente: Cliente]; eliminar: [cliente: Cliente] }>()

  const clientes = ref<Cliente[]>([])
  const cargando = ref(true)
  const error = ref(false)

  async function cargarClientes() {
    cargando.value = true
    error.value = false

    try {
      clientes.value = await obtenerClientes()
    } catch (e) {
      console.error(e)
      error.value = true
    } finally {
      cargando.value = false
    }
  }

  onMounted(cargarClientes)

  // Permite recargar la lista desde el componente padre
  defineExpose({ cargarClientes })
</script>

<template>
  
  <!-- Loading: solo en la primera carga, al recargar se mantiene la lista visible -->
  <p v-if="cargando && clientes.length === 0" role="status" class="py-12 text-center text-sm text-neutral-500">
    Cargando clientes…
  </p>

  <!-- Error -->
  <div v-else-if="error" role="alert" class="py-12 text-center text-sm text-neutral-600">
    <p>No se pudieron cargar los clientes.</p>
    <button
      type="button"
      class="mt-3 cursor-pointer font-medium text-neutral-900 underline underline-offset-4 hover:text-neutral-600"
      @click="cargarClientes"
    >
      Reintentar
    </button>
  </div>

  <!-- No hay clientes -->
  <p v-else-if="clientes.length === 0" class="py-12 text-center text-sm text-neutral-500">
    Aún no hay clientes registrados.
  </p>

  <!-- Lista de clientes con apariencia de tabla -->
  <div v-else class="overflow-x-auto">
    <div class="min-w-2xl text-left text-sm">
      <!-- Encabezado visual: cada item incluye sus etiquetas para lectores de pantalla -->
      <div
        aria-hidden="true"
        class="grid grid-cols-clientes gap-x-6 border-b border-neutral-300 py-3 font-medium text-neutral-500"
      >
        <span>Nombre</span>
        <span>Email</span>
        <span>Teléfono</span>
        <span>Empresa</span>
      </div>

      <ul role="list" aria-label="Clientes" class="divide-y divide-neutral-200">
        <ClienteItem
          v-for="cliente in clientes"
          :key="cliente.id"
          :cliente="cliente"
          @editar="emit('editar', cliente)"
          @eliminar="emit('eliminar', cliente)"
        />
      </ul>
    </div>
  </div>
</template>
