// src/api/authAdmin.ts
import axios from "axios";

const API_URL =
  import.meta.env.VITE_API_URL?.replace(/\/$/, "") || "https://backend-production-e5d6.up.railway.app"; //creo aqui era link o url del servidor o el link del admin

export async function loginAdmin(username: string, password: string) {
  try {
    const response = await axios.post(`${API_URL}/token/`, {
      username,
      password,
    });

    const data = response.data;

    // Guardar tokens en localStorage
    localStorage.setItem("adminToken", data.access);
    localStorage.setItem("adminRefresh", data.refresh);

    return data;
  } catch (error: any) {
    console.error("Error al iniciar sesión:", error.response?.data || error.message);
    throw new Error(
      error.response?.data?.detail || "Error al iniciar sesión. Verifica tus credenciales."
    );
  }
}

export function logoutAdmin() {
  localStorage.removeItem("adminToken");
  localStorage.removeItem("adminRefresh");
}

export function isAdminLoggedIn(): boolean {
  return !!localStorage.getItem("adminToken");
}
