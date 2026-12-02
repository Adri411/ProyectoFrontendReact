import { useEffect, useState } from "react";
import { useParams, useNavigate, useMatch } from "react-router-dom";
import type { Jugador, RespuestaJugadores, Usuario } from "../types/tipos";
import { API, modificar } from "../services/api";
import {
  Panel,
  Controles,
  Entrada,
  Selector,
  MensajeError,
  TablaContenedor,
  Paginacion,
  BotonClaro,
  Boton,
} from "../styles/estilos";
import FichaJugador from "../components/FichaJugador";

import FormJugador from "../components/FormJugador";

const JUGADORES_POR_PAGINA = 25;

function normalizar(texto: string) {
  return texto
    .toLocaleLowerCase("es")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

interface Props {
  seccion: string;
  usuario: Usuario;
  token: string;
  orden: string;
  setOrden: (orden: string) => void;
}

export default function Jugadores({
  seccion,
  orden,
  setOrden,
  usuario,
  token,
}: Props) {
  const [jugadores, setJugadores] = useState<Jugador[]>([]);
  const [busqueda, setBusqueda] = useState("");
  const [pagina, setPagina] = useState(1);
  const [seleccionado, setSeleccionado] = useState<Jugador | null>(null);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { id: idEdicion } = useParams();
  const nuevo = useMatch("/jugadores/nuevo");
  const formulario = Boolean(idEdicion || nuevo);
  const [editando, setEditando] = useState<Jugador | null>(null);
  const [errorEdicion, setErrorEdicion] = useState("");
  const [revision, setRevision] = useState(0);
  const [ocupado, setOcupado] = useState(false);
  const [errorCrud, setErrorCrud] = useState("");
  const puedeModificar =
    usuario.rol === "Administrador" || usuario.rol === "Moderador";

  function abrirFormulario(jugador: Jugador | null) {
    setErrorCrud("");
    setEditando(null);
    setErrorEdicion("");
    navigate(jugador ? `/jugadores/${jugador._id}/editar` : "/jugadores/nuevo");
  }

  function cerrarFormulario() {
    navigate("/jugadores");
    setEditando(null);
    setErrorEdicion("");
  }

  function actualizarListado() {
    cerrarFormulario();
    setPagina(1);
    setRevision((n) => n + 1);
  }

  async function eliminarJugador(jugador: Jugador) {
    if (ocupado || !window.confirm(`¿Eliminar a ${jugador.name}?`)) return;
    setOcupado(true);
    setErrorCrud("");
    try {
      await modificar(`/jugadores/${jugador._id}`, "DELETE", token);
      actualizarListado();
    } catch (fallo) {
      setErrorCrud(
        fallo instanceof Error ? fallo.message : "No se pudo eliminar.",
      );
    } finally {
      setOcupado(false);
    }
  }

  // Carga el registro actualizado antes de mostrar el formulario de edición.
  useEffect(() => {
    if (!idEdicion || seccion !== "jugadores") return;

    const controlador = new AbortController();
    setEditando(null);
    setErrorEdicion("");

    async function cargarEdicion() {
      try {
        const respuesta = await fetch(`${API}/jugadores/${idEdicion}`, {
          headers: { Authorization: `Bearer ${token}` },
          signal: controlador.signal,
        });
        const datos = await respuesta.json();
        if (!respuesta.ok)
          throw new Error(datos.error || "No se pudo cargar el registro.");
        if (!controlador.signal.aborted) setEditando(datos);
      } catch (fallo) {
        if (!controlador.signal.aborted) {
          setErrorEdicion(
            fallo instanceof Error
              ? fallo.message
              : "Error al cargar los datos.",
          );
        }
      }
    }

    void cargarEdicion();
    return () => controlador.abort();
  }, [idEdicion, seccion, token]);

  useEffect(() => {
    const controlador = new AbortController();
    const signal = controlador.signal;

    async function cargarJugadores() {
      setCargando(true);
      setError("");

      try {
        const lista: Jugador[] = [];
        let total: number;

        do {
          const respuesta = await fetch(
            `${API}/jugadores?limit=100&offset=${lista.length}`,
            { signal },
          );

          const datos: RespuestaJugadores = await respuesta.json();

          if (!respuesta.ok) {
            throw new Error(
              datos.error || "No se pudieron cargar los jugadores.",
            );
          }

          total = datos.count;

          if (datos.results.length === 0) break;

          lista.push(...datos.results);
        } while (lista.length < total);

        if (!signal.aborted) {
          setJugadores(lista);
        }
      } catch (fallo) {
        if (!signal.aborted) {
          setError(
            fallo instanceof Error
              ? fallo.message
              : "No se pudieron cargar los jugadores.",
          );
        }
      } finally {
        if (!signal.aborted) {
          setCargando(false);
        }
      }
    }

    void cargarJugadores();

    return () => controlador.abort();
  }, [revision]);

  const textoBuscado = normalizar(busqueda.trim());

  const filtrados = jugadores.filter((jugador) =>
    normalizar(jugador.name).includes(textoBuscado),
  );

  const ordenados = [...filtrados].sort((a, b) => {
    const comparacion = a.name.localeCompare(b.name, "es", {
      sensitivity: "base",
    });

    return orden === "az" ? comparacion : -comparacion;
  });

  const inicio = (pagina - 1) * JUGADORES_POR_PAGINA;
  const jugadoresPagina = ordenados.slice(
    inicio,
    inicio + JUGADORES_POR_PAGINA,
  );
  const totalPaginas = Math.ceil(ordenados.length / JUGADORES_POR_PAGINA);

  if (seccion === "jugadores" && formulario && puedeModificar) {
    if (idEdicion && (!editando || editando._id !== idEdicion)) {
      return (
        <Panel>
          {errorEdicion ? (
            <MensajeError>{errorEdicion}</MensajeError>
          ) : (
            <p>Cargando datos...</p>
          )}
          <BotonClaro onClick={cerrarFormulario}>Volver</BotonClaro>
        </Panel>
      );
    }
    return (
      <Panel>
        <FormJugador
          key={idEdicion || "nuevo"}
          jugador={idEdicion ? editando : null}
          token={token}
          cerrar={cerrarFormulario}
          guardado={actualizarListado}
        />
      </Panel>
    );
  }

  return (
    <>
      {seccion === "jugadores" && (
        <Panel>
          <small>CATÁLOGO</small>
          <h1>Jugadores</h1>
          {puedeModificar && (
            <Boton disabled={ocupado} onClick={() => abrirFormulario(null)}>
              Nuevo jugador
            </Boton>
          )}
          {errorCrud && <MensajeError role="alert">{errorCrud}</MensajeError>}

          <Controles>
            <Entrada
              type="search"
              placeholder="Buscar jugadores..."
              value={busqueda}
              onChange={(evento) => {
                setBusqueda(evento.target.value);
                setPagina(1);
              }}
            />

            <Selector
              aria-label="Ordenar jugadores"
              value={orden}
              onChange={(evento) => {
                setOrden(evento.target.value);
                setPagina(1);
              }}
            >
              <option value="az">Nombre A–Z</option>
              <option value="za">Nombre Z–A</option>
            </Selector>
          </Controles>

          <p>
            Mostrando {jugadoresPagina.length} de {filtrados.length} jugadores
          </p>

          {error && <MensajeError role="alert">{error}</MensajeError>}
          {cargando && <p>Cargando jugadores...</p>}

          {!cargando && !error && filtrados.length === 0 && (
            <p>
              {jugadores.length > 0
                ? "No se encontraron jugadores con ese nombre."
                : "No hay jugadores registrados."}
            </p>
          )}

          {!cargando && jugadoresPagina.length > 0 && (
            <>
              <TablaContenedor>
                <table>
                  <thead>
                    <tr>
                      <th>Jugador</th>
                      <th>Dorsal</th>
                      <th>Posición</th>
                      <th>Ficha</th>
                      {puedeModificar && <th>Acciones</th>}
                    </tr>
                  </thead>

                  <tbody>
                    {jugadoresPagina.map((jugador) => (
                      <tr key={jugador._id}>
                        <td>{jugador.name}</td>
                        <td>{jugador.dorsal}</td>
                        <td>{jugador.posicion}</td>
                        <td>
                          <BotonClaro
                            type="button"
                            onClick={() => setSeleccionado(jugador)}
                          >
                            Ver ficha
                          </BotonClaro>
                        </td>
                        {puedeModificar && (
                          <td>
                            <BotonClaro
                              disabled={ocupado}
                              onClick={() => abrirFormulario(jugador)}
                            >
                              Editar
                            </BotonClaro>{" "}
                            <BotonClaro
                              disabled={ocupado}
                              onClick={() => eliminarJugador(jugador)}
                            >
                              Eliminar
                            </BotonClaro>
                          </td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </TablaContenedor>

              <Paginacion>
                <span>
                  Página {pagina} de {totalPaginas}
                </span>

                <span>
                  <BotonClaro
                    type="button"
                    disabled={pagina === 1}
                    onClick={() => setPagina(pagina - 1)}
                  >
                    Anterior
                  </BotonClaro>{" "}
                  <BotonClaro
                    type="button"
                    disabled={pagina >= totalPaginas}
                    onClick={() => setPagina(pagina + 1)}
                  >
                    Siguiente
                  </BotonClaro>
                </span>
              </Paginacion>
            </>
          )}
        </Panel>
      )}
      {seleccionado && (
        <FichaJugador
          seleccionado={seleccionado}
          cerrar={() => setSeleccionado(null)}
        />
      )}
    </>
  );
}
