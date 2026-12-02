import { useState } from "react";
import type { FormEvent } from "react";
import type { UsuarioListado } from "../types/tipos";
import { modificar } from "../services/api";
import { Entrada, Boton, BotonClaro, MensajeError } from "../styles/estilos";

interface Props {
  usuario: UsuarioListado | null;
  token: string;
  cerrar: () => void;
  guardado: () => void;
}

export default function FormUsuario({
  usuario,
  token,
  cerrar,
  guardado,
}: Props) {
  const [nombre, setNombre] = useState(usuario?.nombre || "");
  const [email, setEmail] = useState(usuario?.email || "");
  const [password, setPassword] = useState("");
  const [edad, setEdad] = useState(
    usuario?.edad != null ? String(usuario.edad) : "",
  );
  const [fechaNacimiento, setFechaNacimiento] = useState(
    usuario?.fechaNacimiento?.slice(0, 10) || "",
  );
  const [error, setError] = useState("");
  const [guardando, setGuardando] = useState(false);

  async function guardar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (guardando) return;
    setError("");
    setGuardando(true);
    try {
      if (nombre.trim().length < 2)
        throw new Error("El nombre debe tener al menos dos caracteres.");
      if (!usuario && (!/[a-z]/.test(password) || !/[A-Z]/.test(password))) {
        throw new Error("La contraseña necesita mayúsculas y minúsculas.");
      }
      const datos = {
        nombre: nombre.trim(),
        edad: edad === "" ? null : Number(edad),
        fechaNacimiento: fechaNacimiento || null,
      };
      if (usuario) {
        await modificar(`/usuarios/${usuario._id}`, "PUT", token, datos);
      } else {
        await modificar("/usuarios", "POST", token, {
          nombre: datos.nombre,
          edad: datos.edad,
          email,
          password,
          fechaNacimiento: fechaNacimiento || undefined,
        });
      }
      guardado();
    } catch (fallo) {
      setError(fallo instanceof Error ? fallo.message : "No se pudo guardar.");
    } finally {
      setGuardando(false);
    }
  }

  return (
    <form onSubmit={guardar}>
      <h2>{usuario ? "Editar usuario" : "Nuevo usuario"}</h2>
      <fieldset
        disabled={guardando}
        style={{ border: 0, padding: 0, margin: 0 }}
      >
        <p>
          <label>
            Nombre
            <br />
            <Entrada
              required
              minLength={2}
              maxLength={50}
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
          </label>
        </p>
        <p>
          <label>
            Correo
            <br />
            <Entrada
              type="email"
              required
              readOnly={!!usuario}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
        </p>
        {!usuario && (
          <p>
            <label>
              Contraseña
              <br />
              <Entrada
                type="password"
                autoComplete="new-password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>
          </p>
        )}
        <p>
          <label>
            Edad
            <br />
            <Entrada
              type="number"
              min={18}
              max={usuario ? 120 : 100}
              required={!usuario}
              value={edad}
              onChange={(e) => setEdad(e.target.value)}
            />
          </label>
        </p>
        <p>
          <label>
            Fecha de nacimiento
            <br />
            <Entrada
              type="date"
              max={new Date().toISOString().slice(0, 10)}
              value={fechaNacimiento}
              onChange={(e) => setFechaNacimiento(e.target.value)}
            />
          </label>
        </p>
        <p>Rol: {usuario?.rol || "Usuario"}</p>
        <p>
          <Boton type="submit">Guardar usuario</Boton>{" "}
          <BotonClaro type="button" onClick={cerrar}>
            Cancelar
          </BotonClaro>
        </p>
      </fieldset>
      {guardando && <p>Guardando...</p>}
      {error && <MensajeError role="alert">{error}</MensajeError>}
    </form>
  );
}
