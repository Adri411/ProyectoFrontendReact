export const API = import.meta.env.VITE_API_URL || "http://localhost:3000";

// Peticiones para crear, editar y eliminar registros.
export async function modificar(
  ruta: string,
  metodo: string,
  token: string,
  datos?: object,
) {
  const respuesta = await fetch(`${API}${ruta}`, {
    method: metodo,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: datos ? JSON.stringify(datos) : undefined,
  });

  if (!respuesta.ok) {
    const error = await respuesta.json().catch(() => ({}));
    throw new Error(
      error.mensajes?.join(". ") ||
        error.errores?.map((e: { mensaje: string }) => e.mensaje).join(". ") ||
        error.error ||
        error.mensaje ||
        `Error HTTP ${respuesta.status}`,
    );
  }
}
