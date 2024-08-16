import { SeverityPill } from "../components/severity-pill";

function formatStatus(estadoId) {
  let color;
  let label;

  switch (estadoId) {
    case 1:
      color = 'success';
      label = 'Activo';
      break;
    case 2:
      color = 'error';
      label = 'Inactivo';
      break;
    case 3:
      color = 'info';
      label = 'Incompleto';
      break;
    default:
      color = 'text'; 
      label = 'Desconocido'; // Texto por defecto si el estado no coincide
  }

  return (
    <SeverityPill color={color}>
      {label}
    </SeverityPill>
  );
}



export default formatStatus;