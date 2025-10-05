<template>
  <div class="min-h-screen flex items-center justify-center bg-slate-900 text-white">
    <div class="bg-slate-800 p-8 rounded-2xl shadow-lg w-full max-w-md">
      <h1 class="text-2xl font-bold text-center text-indigo-400 mb-6">Panel Administrador</h1>

      <form @submit.prevent="handleLogin" class="space-y-4">
        <div>
          <label class="block text-sm text-slate-300 mb-1">Usuario</label>
          <input
            v-model="username"
            type="text"
            required
            class="w-full bg-slate-700 border border-slate-600 rounded-xl px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>

        <div>
          <label class="block text-sm text-slate-300 mb-1">Contraseña</label>
          <input
            v-model="password"
            type="password"
            required
            class="w-full bg-slate-700 border border-slate-600 rounded-xl px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>

        <button
          type="submit"
          class="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-2 rounded-xl transition"
          :disabled="loading"
        >
          {{ loading ? 'Iniciando sesión...' : 'Iniciar sesión' }}
        </button>

        <p v-if="error" class="text-red-400 text-sm text-center mt-2">{{ error }}</p>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { loginAdmin } from "@/composables/authAdmin";

const username = ref("");
const password = ref("");
const error = ref("");
const loading = ref(false);
const router = useRouter();

async function handleLogin() {
  loading.value = true;
  error.value = "";
  try {
    await loginAdmin(username.value, password.value);
    router.push("/admin"); // Redirige al panel si el login es exitoso
  } catch {
    error.value = "Credenciales incorrectas";
  } finally {
    loading.value = false;
  }
}
</script>
