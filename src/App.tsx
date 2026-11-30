import { useState } from "react";
import type { Usuario } from "./types/tipos";
import { API } from "./services/api";
import { Aplicacion, ZonaPrincipal, Contenido } from "./styles/estilos";
import Login from "./pages/Login";
import Jugadores from "./pages/Jugadores";
import Usuarios from "./pages/Usuarios";
import Perfil from "./pages/Perfil";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

export default function App() {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [token, setToken] = useState("");
  const [seccion, setSeccion] = useState("jugadores");
  const [orden, setOrden] = useState("az");

  function iniciarSesion(token: string, usuario: Usuario) {
    setToken(token);
    setUsuario(usuario);
  }

  async function cerrarSesion() {
    try {
      await fetch(`${API}/api/auth/logout`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
    } catch {
      // La sesión local se cierra aunque el servidor no responda.
    }
    setToken("");
    setSeccion("jugadores");
    setUsuario(null);
  }

  if (!usuario) {
    return <Login onLogin={iniciarSesion} />;
  }

  return (
    <Aplicacion>
      <Sidebar usuario={usuario} seccion={seccion} setSeccion={setSeccion} />
      <ZonaPrincipal>
        <Navbar
          usuario={usuario}
          setSeccion={setSeccion}
          cerrarSesion={cerrarSesion}
        />
        <Contenido>
          {seccion === "perfil" && <Perfil usuario={usuario} />}
          {usuario.rol === "Administrador" && (
            <Usuarios seccion={seccion} usuario={usuario} token={token} />
          )}
          <Jugadores seccion={seccion} orden={orden} setOrden={setOrden} />
        </Contenido>
      </ZonaPrincipal>
    </Aplicacion>
  );
}
