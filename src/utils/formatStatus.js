import { SeverityPill } from "../components/severity-pill";

function formatStatus(estadoId) {
    if (estadoId == 1) {
      return (<SeverityPill
        color={(estadoId == '1' && 'success')}
      > Activo
      </SeverityPill>);
    } else if(estadoId == 2) {
      return (<SeverityPill
        color={('error')}
      > Inactivo
      </SeverityPill>);
    } else if(estadoId == 3) {
      return (<SeverityPill
        color={('info')}
      > Incompleto
      </SeverityPill>);
    }
  } 


export default formatStatus;