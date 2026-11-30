import { FondoFicha, Ficha, BotonClaro } from "../styles/estilos";
import type { Jugador } from "../types/tipos";

interface Props {
  seleccionado: Jugador;
  cerrar: () => void;
}

export default function FichaJugador({ seleccionado, cerrar }: Props) {
  return (
    <FondoFicha onClick={cerrar}>
      <Ficha
        role="dialog"
        aria-modal="true"
        onClick={(evento) => evento.stopPropagation()}
      >
        <h2>Ficha de jugador</h2>

        {seleccionado.foto && (
          <img
            src={seleccionado.foto}
            alt={`Foto de ${seleccionado.name}`}
          />
        )}

        <h3>{seleccionado.name}</h3>
        <p>Dorsal: {seleccionado.dorsal}</p>
        <p>Posición: {seleccionado.posicion}</p>
        <p>Nacionalidad: {seleccionado.nacionalidad || "No indicada"}</p>
        <p>Estado: {seleccionado.retirado ? "Retirado" : "En activo"}</p>

        <BotonClaro
          type="button"
          onClick={cerrar}
        >
          Cerrar ficha
        </BotonClaro>
      </Ficha>
    </FondoFicha>
  );
}
