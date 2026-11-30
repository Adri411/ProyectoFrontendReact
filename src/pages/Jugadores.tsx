import { useEffect, useState } from "react";
import type { Jugador, RespuestaJugadores } from "../types/tipos";
import { API } from "../services/api";
import {
  Panel,
  Controles,
  Entrada,
  Selector,
  MensajeError,
  TablaContenedor,
  Paginacion,
  BotonClaro,
} from "../styles/estilos";
import FichaJugador from "../components/FichaJugador";

const JUGADORES_POR_PAGINA = 25;

function normalizar(texto: string) {
  return texto
    .toLocaleLowerCase("es")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

interface Props {
  seccion: string;
  orden: string;
  setOrden: (orden: string) => void;
}

export default function Jugadores({ seccion, orden, setOrden }: Props) {
  const [jugadores, setJugadores] = useState<Jugador[]>([]);
  const [busqueda, setBusqueda] = useState("");
  const [pagina, setPagina] = useState(1);
  const [seleccionado, setSeleccionado] = useState<Jugador | null>(null);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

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
  }, []);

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

  return (
    <>
      {seccion === "jugadores" && (
        <Panel>
          <small>CATÁLOGO</small>
          <h1>Jugadores</h1>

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
