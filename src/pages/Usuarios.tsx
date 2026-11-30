import { useEffect, useState } from "react";
import type { Usuario, UsuarioListado } from "../types/tipos";
import { API } from "../services/api";
import {
  Panel,
  MensajeError,
  TablaContenedor,
  Paginacion,
  BotonClaro,
} from "../styles/estilos";

interface Props {
  seccion: string;
  usuario: Usuario;
  token: string;
}

export default function Usuarios({ seccion, usuario, token }: Props) {
  const [usuarios, setUsuarios] = useState<UsuarioListado[]>([]);
  const [paginaUsuarios, setPaginaUsuarios] = useState(1);
  const [totalUsuarios, setTotalUsuarios] = useState(0);
  const [cargandoUsuarios, setCargandoUsuarios] = useState(false);
  const [errorUsuarios, setErrorUsuarios] = useState("");

  useEffect(() => {
    if (seccion !== "usuarios" || usuario?.rol !== "Administrador" || !token)
      return;

    const controlador = new AbortController();
    const offset = (paginaUsuarios - 1) * 25;

    async function cargarUsuarios() {
      setCargandoUsuarios(true);
      setErrorUsuarios("");
      try {
        const respuesta = await fetch(
          `${API}/usuarios?limit=25&offset=${offset}`,
          {
            headers: { Authorization: `Bearer ${token}` },
            signal: controlador.signal,
          },
        );
        const datos = await respuesta.json();
        if (!respuesta.ok)
          throw new Error(datos.error || "No se pudieron cargar los usuarios.");
        if (!controlador.signal.aborted) {
          setUsuarios(datos.results);
          setTotalUsuarios(datos.count);
        }
      } catch (fallo) {
        if (!controlador.signal.aborted) {
          setErrorUsuarios(
            fallo instanceof Error
              ? fallo.message
              : "Error al cargar usuarios.",
          );
        }
      } finally {
        if (!controlador.signal.aborted) setCargandoUsuarios(false);
      }
    }

    void cargarUsuarios();
    return () => controlador.abort();
  }, [seccion, usuario, token, paginaUsuarios]);

  if (seccion !== "usuarios") return null;

  return (
    <Panel>
      <h1>Usuarios</h1>
      {cargandoUsuarios && <p>Cargando usuarios...</p>}
      {errorUsuarios && <MensajeError>{errorUsuarios}</MensajeError>}
      {!cargandoUsuarios && !errorUsuarios && (
        <>
          <p>
            Mostrando {usuarios.length} de {totalUsuarios} usuarios
          </p>
          {usuarios.length === 0 && <p>No hay usuarios registrados.</p>}
          <TablaContenedor>
            <table>
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Correo</th>
                  <th>Rol</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {usuarios.map((u) => (
                  <tr key={u._id}>
                    <td>{u.nombre}</td>
                    <td>{u.email}</td>
                    <td>{u.rol}</td>
                    <td>{u.activo ? "Activo" : "Inactivo"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </TablaContenedor>
          <Paginacion>
            <span>Página {paginaUsuarios}</span>
            <span>
              <BotonClaro
                disabled={paginaUsuarios === 1}
                onClick={() => setPaginaUsuarios(paginaUsuarios - 1)}
              >
                Anterior
              </BotonClaro>{" "}
              <BotonClaro
                disabled={paginaUsuarios * 25 >= totalUsuarios}
                onClick={() => setPaginaUsuarios(paginaUsuarios + 1)}
              >
                Siguiente
              </BotonClaro>
            </span>
          </Paginacion>
        </>
      )}
    </Panel>
  );
}
