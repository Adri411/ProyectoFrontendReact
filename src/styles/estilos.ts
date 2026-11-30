import styled from "@emotion/styled";

export const LoginContenedor = styled.main`
  max-width: 500px;
  margin: 60px auto;
  padding: 28px;
  border: 1px solid #d9dfd9;
  border-radius: 10px;
  background: #fffefa;
  color: #19352b;
  font-family: Arial, sans-serif;
`;

export const Aplicacion = styled.div`
  display: flex;
  min-height: 100vh;
  background: #f5f4ef;
  color: #19352b;
  font-family: Arial, sans-serif;

  @media (max-width: 650px) {
    flex-direction: column;
  }
`;

export const BarraLateral = styled.aside`
  width: 210px;
  flex-shrink: 0;
  padding: 22px 16px;
  background: #153f34;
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
`;

export const Menu = styled.button`
  display: block;
  width: 100%;
  margin-bottom: 8px;
  padding: 12px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: white;
  text-align: left;
  cursor: pointer;
  font-size: 14px;

  &:hover, &[aria-current="page"] {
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
  gap: 12px;
  border-bottom: 1px solid #e0e5e1;
  background: #fffefa;
  font-size: 13px;

  @media (max-width: 650px) {
    padding: 10px 16px;
    flex-wrap: wrap;
  }
`;

export const Contenido = styled.main`
  max-width: 1100px;
  margin: 35px auto;
  padding: 0 24px;
`;

export const Panel = styled.section`
  padding: 22px;
  border: 1px solid #d9dfd9;
  border-radius: 9px;
  background: #fffefa;
`;

export const Controles = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  margin: 18px 0;
`;

export const Entrada = styled.input`
  width: 100%;
  max-width: 420px;
  padding: 11px 12px;
  border: 1px solid #d1d9d2;
  border-radius: 7px;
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
  border-radius: 7px;
  background: white;
  color: #19352b;
`;

export const Boton = styled.button`
  padding: 9px 14px;
  border: 0;
  border-radius: 7px;
  background: #21765b;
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
  color: #19352b;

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
    padding: 12px;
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
  gap: 12px;
  margin-top: 18px;
  font-size: 14px;
`;

export const MensajeError = styled.p`
  color: #a12626;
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
  background: #fffefa;

  img {
    width: 100px;
    height: 100px;
    border-radius: 8px;
    object-fit: cover;
  }
`;
