import styled from "@emotion/styled";

export const LoginContenedor = styled.main`
  max-width: 380px;
  margin: 90px auto;
  padding: 32px;
  box-sizing: border-box;
  border: 1px solid ${({ theme }) => theme.colores.borde};
  border-top: 5px solid ${({ theme }) => theme.colores.principal};
  border-radius: 12px;
  background: ${({ theme }) => theme.colores.panel};
  color: ${({ theme }) => theme.colores.texto};
  font-family: Arial, sans-serif;
  box-shadow: 0 8px 25px #00000015;

  h1,
  > p {
    text-align: center;
  }

  input {
    box-sizing: border-box;
    margin-top: 8px;
  }

  button {
    width: 100%;
    padding: 12px;
  }
`;

export const Aplicacion = styled.div`
  display: flex;
  min-height: 100vh;
  background: ${({ theme }) => theme.colores.fondo};
  color: ${({ theme }) => theme.colores.texto};
  font-family: Arial, sans-serif;

  @media (max-width: 650px) {
    flex-direction: column;
  }
`;

export const BarraLateral = styled.aside`
  width: 210px;
  flex-shrink: 0;
  padding: 22px ${({ theme }) => theme.espacios.normal};
  background: ${({ theme }) => theme.colores.principal};
  color: white;

  h2 {
    margin: 0 0 28px;
    font-size: 19px;
  }

  @media (max-width: 650px) {
    width: auto;
    padding: 14px 16px;

    h2 {
      margin-bottom: 12px;
    }
  }

  position: sticky;
  top: 0;
  height: 100vh;
  align-self: flex-start;
  box-sizing: border-box;
  overflow-y: auto;
`;

export const Menu = styled.button`
  display: block;
  width: 100%;
  margin-bottom: 8px;
  padding: ${({ theme }) => theme.espacios.pequeno};
  border: 0;
  border-radius: ${({ theme }) => theme.radio};
  background: transparent;
  color: white;
  text-align: left;
  cursor: pointer;
  font-size: 14px;

  &:hover,
  &[aria-current="page"] {
    background: #306b57;
  }
`;

export const ZonaPrincipal = styled.div`
  flex: 1;
  min-width: 0;
`;

export const BarraSuperior = styled.header`
  min-height: 62px;
  padding: 10px 28px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: ${({ theme }) => theme.espacios.pequeno};
  border-bottom: 1px solid #e0e5e1;
  background: ${({ theme }) => theme.colores.panel};
  font-size: 13px;

  @media (max-width: 650px) {
    padding: 10px 16px;
    flex-wrap: wrap;
    position: static;
    height: auto;
    align-self: stretch;
  }
`;

export const Contenido = styled.main`
  max-width: 1100px;
  margin: 35px auto;
  padding: 0 ${({ theme }) => theme.espacios.grande};
`;

export const Panel = styled.section`
  padding: 22px;
  border: 1px solid ${({ theme }) => theme.colores.borde};
  border-radius: 9px;
  background: ${({ theme }) => theme.colores.panel};
`;

export const Controles = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.espacios.pequeno};
  flex-wrap: wrap;
  margin: 18px 0;
`;

export const Entrada = styled.input`
  width: 100%;
  max-width: 420px;
  padding: 11px 12px;
  border: 1px solid #d1d9d2;
  border-radius: ${({ theme }) => theme.radio};
  background: white;
  font-size: 14px;

  &:focus {
    outline: 2px solid #247d6144;
    border-color: #247d61;
  }
`;

export const Selector = styled.select`
  padding: 11px 12px;
  border: 1px solid #d1d9d2;
  border-radius: ${({ theme }) => theme.radio};
  background: white;
  color: ${({ theme }) => theme.colores.texto};
`;

export const Boton = styled.button`
  padding: 9px 14px;
  border: 0;
  border-radius: ${({ theme }) => theme.radio};
  background: ${({ theme }) => theme.colores.secundario};
  color: white;
  cursor: pointer;

  &:hover {
    background: #195f49;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const BotonClaro = styled(Boton)`
  background: #e6f1eb;
  color: ${({ theme }) => theme.colores.texto};

  &:hover {
    background: #d4e8dc;
  }
`;

export const TablaContenedor = styled.div`
  overflow-x: auto;
  margin-top: 18px;

  table {
    width: 100%;
    border-collapse: collapse;
  }

  th,
  td {
    padding: ${({ theme }) => theme.espacios.pequeno};
    border-bottom: 1px solid #e1e5df;
    text-align: left;
  }

  th {
    background: #f0f3ee;
    color: #52645a;
    font-size: 13px;
  }
`;

export const Paginacion = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: ${({ theme }) => theme.espacios.pequeno};
  margin-top: 18px;
  font-size: 14px;
`;

export const MensajeError = styled.p`
  color: ${({ theme }) => theme.colores.error};
`;

export const FondoFicha = styled.div`
  position: fixed;
  inset: 0;
  z-index: 5;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: #10231dcc;
`;

export const Ficha = styled.section`
  width: 100%;
  max-width: 500px;
  padding: 24px;
  border-radius: 10px;
  background: ${({ theme }) => theme.colores.panel};

  img {
    width: 100px;
    height: 100px;
    border-radius: 8px;
    object-fit: cover;
  }
`;

export const Avatar = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colores.principal};
  color: white;
  font-weight: bold;
`;
