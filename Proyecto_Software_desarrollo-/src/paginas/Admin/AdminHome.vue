<template>
  <div class="min-h-screen bg-slate-900 text-white flex flex-col">
    <!-- Header -->
    <header class="bg-slate-800 px-6 py-4 flex justify-between items-center shadow-md">
      <div class="flex items-center gap-3">
        <button
          @click="toggleMenu"
          class="text-white text-2xl hover:text-indigo-400 transition"
        >
          ☰
        </button>
        <h1 class="text-xl font-semibold text-indigo-400">iEssence</h1>
        <span class="text-sm text-gray-400 ml-2">Panel de Administración</span>
      </div>

      <div class="flex items-center gap-3">
        <span class="text-sm">
          Hola, <b>{{ userName }}</b>
        </span>
        <button
          @click="logout"
          class="bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1 rounded-md transition"
        >
          Cerrar sesión
        </button>
      </div>
    </header>

    <!-- Contenido principal -->
    <main class="flex-1 flex flex-col items-center justify-center p-10">
      <h2 class="text-2xl font-bold mb-8 text-indigo-300">
        Vista Perfil Administrador
      </h2>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <button
          @click="goTo('productos')"
          class="bg-slate-800 border border-slate-700 hover:border-indigo-400 hover:bg-slate-700 text-white font-semibold py-4 px-6 rounded-xl shadow-lg hover:scale-105 transition"
        >
          Ir a Sección de Productos
        </button>

        <button
          @click="goTo('bodegas')"
          class="bg-slate-800 border border-slate-700 hover:border-indigo-400 hover:bg-slate-700 text-white font-semibold py-4 px-6 rounded-xl shadow-lg hover:scale-105 transition"
        >
          Ir a Sección de Stock
        </button>

        <button
          @click="goTo('ventas')"
          class="bg-slate-800 border border-slate-700 hover:border-indigo-400 hover:bg-slate-700 text-white font-semibold py-4 px-6 rounded-xl shadow-lg hover:scale-105 transition"
        >
          Ir a Sección de Métricas de Ventas
        </button>

        <button
          @click="goTo('usuarios')"
          class="bg-slate-800 border border-slate-700 hover:border-indigo-400 hover:bg-slate-700 text-white font-semibold py-4 px-6 rounded-xl shadow-lg hover:scale-105 transition col-span-full sm:col-span-2 lg:col-span-1"
        >
          Ir a Sección de Usuarios
        </button>
      </div>

      <button
        @click="goTo('home')"
        class="mt-12 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:scale-105 transition"
      >
        Volver a Home
      </button>
    </main>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";
import { ref, onMounted } from "vue";
import { logoutAdmin } from "@/composables/authAdmin.ts";

const router = useRouter();
const userName = ref("Administrador"); // En el futuro puedes reemplazarlo por datos reales del backend

// ✅ Si no hay sesión de admin, redirige al login automáticamente
onMounted(() => {
  const token = localStorage.getItem("admin_token");
  if (!token) {
    router.push("/admin/login");
  }
});

// ✅ Navegación interna entre secciones del panel
const goTo = (section) => {
  switch (section) {
    case "home":
      router.push("/");
      break;
    case "productos":
      router.push("/admin/productos");
      break;
    case "bodegas":
      router.push("/admin/bodegas");
      break;
    case "ventas":
      router.push("/admin/ventas");
      break;
    case "usuarios":
      router.push("/admin/usuarios");
      break;
    default:
      console.warn(`Ruta desconocida: ${section}`);
  }
};

// ✅ Cierre de sesión del administrador
const logout = () => {
  logoutAdmin(); // Elimina el admin_token
  router.push("/admin/login");
};

// 🔹 (Opcional) Menú lateral futuro
const toggleMenu = () => {
  console.log("Menú lateral (pendiente de implementar)");
};
</script>

<style scoped>
/* Efecto sutil de sombra en hover */
button {
  transition: all 0.25s ease-in-out;
}
</style>
