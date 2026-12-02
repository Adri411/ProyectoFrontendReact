import type { Usuario } from "../types/tipos";
import { Panel, Avatar } from "../styles/estilos";

export default function Perfil({ usuario }: { usuario: Usuario }) {
  return (
    <Panel>
      <h1>Mi perfil</h1>
      <Avatar>{usuario.nombre.slice(0, 2).toUpperCase()}</Avatar>{" "}
      <p>Nombre: {usuario.nombre}</p>
      <p>Correo: {usuario.email}</p>
      <p>Rol: {usuario.rol}</p>
    </Panel>
  );
}
