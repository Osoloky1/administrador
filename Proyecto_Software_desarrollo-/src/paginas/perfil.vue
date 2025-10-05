<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold text-gray-800 mb-6">Perfil de Usuario</h1>

    <div class="bg-white shadow-md rounded-2xl p-6 max-w-3xl mx-auto">
      <div class="flex flex-col md:flex-row items-start gap-6">

        <div class="flex-1 w-full">
          <form @submit.prevent="confirmChanges" class="space-y-4">
            
            <div>
              <label class="block text-gray-700 font-semibold mb-1">Nombre</label>
              <input
                v-model="formData.name"
                type="text"
                class="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label class="block text-gray-700 font-semibold mb-1">Correo</label>
              <input
                v-model="formData.email"
                type="email"
                class="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label class="block text-gray-700 font-semibold mb-1">Contraseña</label>
              <input
                v-model="formData.password"
                type="password"
                placeholder="••••••••"
                class="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div class="text-right">
              <button
                type="submit"
                class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Guardar Cambios
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>

    <div
      v-if="showModal"
      class="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50"
    >
      <div class="bg-white rounded-xl shadow-lg p-6 w-96">
        <h2 class="text-lg font-semibold text-gray-800 mb-4">Confirmar cambios</h2>
        <p class="text-gray-600 mb-6">¿Estás seguro de que deseas guardar los cambios?</p>
        <div class="flex justify-end gap-3">
          <button
            @click="cancelChanges"
            class="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400 transition"
          >
            Cancelar
          </button>
          <button
            @click="saveChanges"
            class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Confirmar
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from "vue";

// Datos del perfil
const formData = reactive({
  name: "Juan Pérez",
  email: "juan.perez@example.com",
  password: "",
});

// Modal
const showModal = ref(false);

// Confirmación de guardado
const confirmChanges = () => {
  showModal.value = true;
};

// Guardar cambios
const saveChanges = () => {
  showModal.value = false;
  console.log("Datos guardados:", formData);
  alert("Cambios guardados correctamente ✅");
};

// Cancelar cambios
const cancelChanges = () => {
  showModal.value = false;
};
</script>

<style scoped>
/* Animación para el modal */
[ v-cloak ] { display: none; }
</style>