export interface Jugador {
  _id: string;
  name: string;
  foto?: string;
  dorsal: number;
  nacimiento?: string;
  nacionalidad?: string;
  posicion: string;
  retirado?: boolean;
  carrera?: { equipo: string; anio: number }[];
}

export interface RespuestaJugadores {
  count: number;
  results: Jugador[];
  error?: string;
}

export interface Usuario {
  nombre: string;
  email: string;
  rol: string;
}

export interface UsuarioListado extends Usuario {
  _id: string;
  activo: boolean;
  edad?: number;
  fechaNacimiento?: string;
}
