import { useState } from "react";
import {
  Routes,
  Route,
  Navigate,
  useNavigate,
  useLocation,
} from "react-router-dom";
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
  const [orden, setOrden] = useState("az");
  const navigate = useNavigate();
  const location = useLocation();
  const seccion = location.pathname.split("/")[1] || "jugadores";

  function setSeccion(seccion: string) {
    navigate(`/${seccion}`);
  }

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
    navigate("/jugadores", { replace: true });
    setUsuario(null);
  }

  if (!usuario) {
    return <Login onLogin={iniciarSesion} />;
  }

  const jugadores = (
    <Jugadores
      seccion="jugadores"
      orden={orden}
      setOrden={setOrden}
      usuario={usuario}
      token={token}
    />
  );
  const usuarios = (
    <Usuarios seccion="usuarios" usuario={usuario} token={token} />
  );
  const administrador = usuario.rol === "Administrador";
  const puedeModificar = administrador || usuario.rol === "Moderador";
  const volver = <Navigate to="/jugadores" replace />;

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
          <Routes>
            <Route path="/jugadores" element={jugadores} />
            <Route
              path="/jugadores/nuevo"
              element={puedeModificar ? jugadores : volver}
            />
            <Route
              path="/jugadores/:id/editar"
              element={puedeModificar ? jugadores : volver}
            />
            <Route
              path="/usuarios"
              element={administrador ? usuarios : volver}
            />
            <Route
              path="/usuarios/nuevo"
              element={administrador ? usuarios : volver}
            />
            <Route
              path="/usuarios/:id/editar"
              element={administrador ? usuarios : volver}
            />
            <Route path="/perfil" element={<Perfil usuario={usuario} />} />
            <Route path="*" element={volver} />
          </Routes>
        </Contenido>
      </ZonaPrincipal>
    </Aplicacion>
  );
}
