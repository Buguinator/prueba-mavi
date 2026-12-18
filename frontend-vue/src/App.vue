<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'
import ClienteModal from '@/components/ClienteModal.vue'
import ClientesTabla from '@/components/ClientesTabla.vue'
import EliminarClienteModal from '@/components/EliminarClienteModal.vue'
import type { Cliente } from '@/types/cliente'

const modalAbierto = ref(false)
const clienteEnEdicion = ref<Cliente>()
const clienteAEliminar = ref<Cliente>()
const tabla = useTemplateRef('tabla')

// Sin cliente abre el formulario vacío; con cliente, en modo edición
function abrirModal(cliente?: Cliente) {
  clienteEnEdicion.value = cliente
  modalAbierto.value = true
}
</script>

<template>
  <div class="flex min-h-screen flex-col bg-white">
    <main class="flex flex-1 flex-col items-center px-6 py-12">
      <h1 class="text-center text-3xl font-bold text-neutral-900">PRUEBA MAVI | CRUD de Clientes</h1>

      <section class="my-auto w-full max-w-4xl pt-12">
        <header class="mb-6 flex items-center justify-between gap-4">
          <h2 class="text-xl font-semibold text-neutral-900">Clientes</h2>
          <button
            type="button"
            class="cursor-pointer rounded-md bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-700"
            @click="abrirModal()"
          >
            Crear cliente
          </button>
        </header>

        <ClientesTabla
          ref="tabla"
          @editar="abrirModal"
          @eliminar="(cliente) => (clienteAEliminar = cliente)"
        />
      </section>

      <ClienteModal
        v-if="modalAbierto"
        :cliente="clienteEnEdicion"
        @guardado="tabla?.cargarClientes()"
        @cerrar="modalAbierto = false"
      />

      <EliminarClienteModal
        v-if="clienteAEliminar"
        :cliente="clienteAEliminar"
        @eliminado="tabla?.cargarClientes()"
        @cerrar="clienteAEliminar = undefined"
      />
    </main>

    <footer class="px-6 py-6 text-center text-sm text-neutral-500">
      <p>Desarrollado por Ing. Jose de Jesus Arroyo Olalde</p>
      <p><time datetime="2026-12-18">18 de diciembre de 2026</time></p>
    </footer>
  </div>
</template>
