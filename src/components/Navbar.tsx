import { BarraSuperior, BotonClaro } from "../styles/estilos";
import type { Usuario } from "../types/tipos";
import { Panel, Avatar } from "../styles/estilos";

interface Props {
  usuario: Usuario;
  setSeccion: (seccion: string) => void;
  cerrarSesion: () => void;
}

export default function Navbar({ usuario, setSeccion, cerrarSesion }: Props) {
  return (
    <BarraSuperior>
      <span>TEMPORADA 26/27</span>
      <span>
        <BotonClaro onClick={() => setSeccion("perfil")}>
          <Avatar>{usuario.nombre.slice(0, 2).toUpperCase()}</Avatar>{" "}
          {usuario.nombre}{" "}
        </BotonClaro>{" "}
        <BotonClaro type="button" onClick={cerrarSesion}>
          Cerrar sesión
        </BotonClaro>
      </span>
    </BarraSuperior>
  );
}
