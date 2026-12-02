import { BarraLateral, Menu } from "../styles/estilos";
import type { Usuario } from "../types/tipos";

interface Props {
  usuario: Usuario;
  seccion: string;
  setSeccion: (seccion: string) => void;
}

export default function Sidebar({ usuario, seccion, setSeccion }: Props) {
  return (
    <BarraLateral>
      <h2>⚽ PURO FUTBOL</h2>
      <Menu
        aria-current={seccion === "jugadores" ? "page" : undefined}
        onClick={() => setSeccion("jugadores")}
      >
        Jugadores
      </Menu>
      {usuario.rol === "Administrador" && (
        <Menu
          aria-current={seccion === "usuarios" ? "page" : undefined}
          onClick={() => setSeccion("usuarios")}
        >
          Usuarios
        </Menu>
      )}
      <Menu
        aria-current={seccion === "perfil" ? "page" : undefined}
        onClick={() => setSeccion("perfil")}
      >
        Mi perfil
      </Menu>
    </BarraLateral>
  );
}
