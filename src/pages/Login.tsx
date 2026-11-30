import { useState } from "react";
import type { FormEvent } from "react";
import {
  LoginContenedor,
  Entrada,
  Boton,
  MensajeError,
} from "../styles/estilos";
import type { Usuario } from "../types/tipos";
import { API } from "../services/api";

interface Props {
  onLogin: (token: string, usuario: Usuario) => void;
}

export default function Login({ onLogin }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  async function iniciarSesion(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setError("");
    setCargando(true);

    try {
      const respuesta = await fetch(`${API}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(datos.error || "No se pudo iniciar sesión.");
      }

      onLogin(datos.token, {
        email: datos.usuario?.email || email,
        nombre: datos.usuario?.nombre || email,
        rol: datos.usuario?.rol || datos.usuario?.role || "Usuario",
      });

      setPassword("");
    } catch (fallo) {
      setError(
        fallo instanceof Error ? fallo.message : "Ha ocurrido un error.",
      );
    } finally {
      setCargando(false);
    }
  }

  return (
    <LoginContenedor>
      <h1>PURO FUTBOL</h1>
      <p>Inicia sesión para ver el catálogo de jugadores.</p>

      <form onSubmit={iniciarSesion}>
        <p>
          <label>
            Correo electrónico
            <Entrada
              type="email"
              value={email}
              onChange={(evento) => setEmail(evento.target.value)}
              required
            />
          </label>
        </p>

        <p>
          <label>
            Contraseña
            <Entrada
              type="password"
              value={password}
              onChange={(evento) => setPassword(evento.target.value)}
              required
            />
          </label>
        </p>

        <Boton type="submit" disabled={cargando}>
          {cargando ? "Entrando..." : "Iniciar sesión"}
        </Boton>
      </form>

      {error && <MensajeError role="alert">{error}</MensajeError>}
    </LoginContenedor>
  );
}
