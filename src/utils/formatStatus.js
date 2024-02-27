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
      > inactivo
      </SeverityPill>);
    } else{
      return (<SeverityPill
        color={('info')}
      > incompleto
      </SeverityPill>);
    }
  } 


export default formatStatus;