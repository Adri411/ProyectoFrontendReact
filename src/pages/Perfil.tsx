import { Panel } from "../styles/estilos";
import type { Usuario } from "../types/tipos";

export default function Perfil({ usuario }: { usuario: Usuario }) {
  return (
    <Panel>
      <h1>Mi perfil</h1>
      <h2>{usuario.nombre.slice(0, 2).toUpperCase()}</h2>
      <p>Nombre: {usuario.nombre}</p>
      <p>Correo: {usuario.email}</p>
      <p>Rol: {usuario.rol}</p>
    </Panel>
  );
}
