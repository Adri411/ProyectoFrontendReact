import { useEffect, useState } from "react";
import { useParams, useNavigate, useMatch } from "react-router-dom";
import type { Usuario, UsuarioListado } from "../types/tipos";
import { API, modificar } from "../services/api";
import {
  Panel,
  MensajeError,
  TablaContenedor,
  Paginacion,
  BotonClaro,
  Boton,
} from "../styles/estilos";

import FormUsuario from "../components/FormUsuario";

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
  const navigate = useNavigate();
  const { id: idEdicion } = useParams();
  const nuevo = useMatch("/usuarios/nuevo");
  const formulario = Boolean(idEdicion || nuevo);
  const [editando, setEditando] = useState<UsuarioListado | null>(null);
  const [errorEdicion, setErrorEdicion] = useState("");
  const [revision, setRevision] = useState(0);
  const [ocupado, setOcupado] = useState(false);
  const [errorCrud, setErrorCrud] = useState("");

  function abrirFormulario(u: UsuarioListado | null) {
    setErrorCrud("");
    setEditando(null);
    setErrorEdicion("");
    navigate(u ? `/usuarios/${u._id}/editar` : "/usuarios/nuevo");
  }

  function cerrarFormulario() {
    navigate("/usuarios");
    setEditando(null);
    setErrorEdicion("");
  }

  function actualizarListado() {
    cerrarFormulario();
    setPaginaUsuarios(1);
    setRevision((n) => n + 1);
  }

  async function eliminarUsuario(u: UsuarioListado) {
    if (
      ocupado ||
      u.email === usuario.email ||
      !window.confirm(`¿Eliminar a ${u.nombre}?`)
    )
      return;
    setOcupado(true);
    setErrorCrud("");
    try {
      await modificar(`/usuarios/${u._id}`, "DELETE", token);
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
    if (!idEdicion || seccion !== "usuarios") return;

    const controlador = new AbortController();
    setEditando(null);
    setErrorEdicion("");

    async function cargarEdicion() {
      try {
        const respuesta = await fetch(`${API}/usuarios/${idEdicion}`, {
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
  }, [seccion, usuario, token, paginaUsuarios, revision]);

  if (seccion !== "usuarios" || usuario.rol !== "Administrador") return null;

  if (formulario) {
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
        <FormUsuario
          key={idEdicion || "nuevo"}
          usuario={idEdicion ? editando : null}
          token={token}
          cerrar={cerrarFormulario}
          guardado={actualizarListado}
        />
      </Panel>
    );
  }

  return (
    <Panel>
      <h1>Usuarios</h1>
      <Boton disabled={ocupado} onClick={() => abrirFormulario(null)}>
        Nuevo usuario
      </Boton>
      {errorCrud && <MensajeError role="alert">{errorCrud}</MensajeError>}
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
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {usuarios.map((u) => (
                  <tr key={u._id}>
                    <td>{u.nombre}</td>
                    <td>{u.email}</td>
                    <td>{u.rol}</td>
                    <td>{u.activo ? "Activo" : "Inactivo"}</td>
                    <td>
                      <BotonClaro
                        disabled={ocupado}
                        onClick={() => abrirFormulario(u)}
                      >
                        Editar
                      </BotonClaro>{" "}
                      <BotonClaro
                        disabled={ocupado || u.email === usuario.email}
                        onClick={() => eliminarUsuario(u)}
                      >
                        Eliminar
                      </BotonClaro>
                    </td>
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
