import { useState } from "react";
import type { FormEvent } from "react";
import type { Jugador } from "../types/tipos";
import { modificar } from "../services/api";
import {
  Entrada,
  Selector,
  Boton,
  BotonClaro,
  MensajeError,
} from "../styles/estilos";

interface Props {
  jugador: Jugador | null;
  token: string;
  cerrar: () => void;
  guardado: () => void;
}

export default function FormJugador({
  jugador,
  token,
  cerrar,
  guardado,
}: Props) {
  const [nombre, setNombre] = useState(jugador?.name || "");
  const [foto, setFoto] = useState(jugador?.foto || "");
  const [dorsal, setDorsal] = useState(jugador ? String(jugador.dorsal) : "");
  const [nacimiento, setNacimiento] = useState(
    jugador?.nacimiento?.slice(0, 10) || "",
  );
  const [nacionalidad, setNacionalidad] = useState(jugador?.nacionalidad || "");
  const [posicion, setPosicion] = useState(jugador?.posicion || "");
  const [retirado, setRetirado] = useState(jugador?.retirado || false);
  const [carrera, setCarrera] = useState(
    (jugador?.carrera || []).map((c) => ({
      id: crypto.randomUUID(),
      equipo: c.equipo,
      anio: String(c.anio),
    })),
  );
  const [error, setError] = useState("");
  const [guardando, setGuardando] = useState(false);

  async function guardar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (guardando) return;
    setError("");
    setGuardando(true);
    try {
      const datos = {
        name: nombre.trim(),
        foto: foto.trim(),
        dorsal: Number(dorsal),
        nacimiento,
        nacionalidad: nacionalidad.trim(),
        posicion,
        retirado,
        carrera: carrera.map((c) => ({
          equipo: c.equipo.trim(),
          anio: Number(c.anio),
        })),
      };
      if (
        datos.name.length < 2 ||
        datos.nacionalidad.length < 2 ||
        datos.carrera.some((c) => c.equipo.length < 2)
      ) {
        throw new Error(
          "El nombre, nacionalidad y equipos deben tener al menos dos caracteres.",
        );
      }
      if (datos.foto && !/^https?:\/\//i.test(datos.foto)) {
        throw new Error("La foto debe ser una URL HTTP o HTTPS.");
      }
      await modificar(
        jugador ? `/jugadores/${jugador._id}` : "/jugadores",
        jugador ? "PUT" : "POST",
        token,
        datos,
      );
      guardado();
    } catch (fallo) {
      setError(fallo instanceof Error ? fallo.message : "No se pudo guardar.");
    } finally {
      setGuardando(false);
    }
  }

  return (
    <form onSubmit={guardar}>
      <h2>{jugador ? "Editar jugador" : "Nuevo jugador"}</h2>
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
              maxLength={100}
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
          </label>
        </p>
        <p>
          <label>
            Foto (URL)
            <br />
            <Entrada
              type="url"
              value={foto}
              onChange={(e) => setFoto(e.target.value)}
            />
          </label>
        </p>
        <p>
          <label>
            Dorsal
            <br />
            <Entrada
              type="number"
              min={1}
              max={99}
              required
              value={dorsal}
              onChange={(e) => setDorsal(e.target.value)}
            />
          </label>
        </p>
        <p>
          <label>
            Fecha de nacimiento
            <br />
            <Entrada
              type="date"
              required
              max={new Date().toISOString().slice(0, 10)}
              value={nacimiento}
              onChange={(e) => setNacimiento(e.target.value)}
            />
          </label>
        </p>
        <p>
          <label>
            Nacionalidad
            <br />
            <Entrada
              required
              minLength={2}
              maxLength={60}
              value={nacionalidad}
              onChange={(e) => setNacionalidad(e.target.value)}
            />
          </label>
        </p>
        <p>
          <label>
            Posición
            <br />
            <Selector
              required
              value={posicion}
              onChange={(e) => setPosicion(e.target.value)}
            >
              <option value="">Seleccionar</option>
              <option>Portero</option>
              <option>Defensa</option>
              <option>Centrocampista</option>
              <option>Delantero</option>
            </Selector>
          </label>
        </p>
        <p>
          <label>
            <input
              type="checkbox"
              checked={retirado}
              onChange={(e) => setRetirado(e.target.checked)}
            />{" "}
            Retirado
          </label>
        </p>
        <h3>Trayectoria</h3>
        {carrera.map((c) => (
          <p key={c.id}>
            <Entrada
              aria-label="Equipo"
              placeholder="Equipo"
              required
              minLength={2}
              maxLength={100}
              value={c.equipo}
              onChange={(e) =>
                setCarrera(
                  carrera.map((f) =>
                    f.id === c.id ? { ...f, equipo: e.target.value } : f,
                  ),
                )
              }
            />{" "}
            <Entrada
              aria-label="Año"
              type="number"
              required
              min={1900}
              max={new Date().getFullYear()}
              value={c.anio}
              onChange={(e) =>
                setCarrera(
                  carrera.map((f) =>
                    f.id === c.id ? { ...f, anio: e.target.value } : f,
                  ),
                )
              }
            />{" "}
            <BotonClaro
              type="button"
              onClick={() => setCarrera(carrera.filter((f) => f.id !== c.id))}
            >
              Quitar
            </BotonClaro>
          </p>
        ))}
        <BotonClaro
          type="button"
          onClick={() =>
            setCarrera([
              ...carrera,
              { id: crypto.randomUUID(), equipo: "", anio: "" },
            ])
          }
        >
          Añadir equipo
        </BotonClaro>
        <p>
          <Boton type="submit">Guardar jugador</Boton>{" "}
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
