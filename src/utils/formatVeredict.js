import { SeverityPill } from "../components/severity-pill";

function formatVeredict(cumple, procesado) {
  if (procesado == 1) {
    if (cumple == 1) {
      return (<SeverityPill
        color={(cumple == 1 && 'success')}
      > cumple
      </SeverityPill>);
    } else {
      return (<SeverityPill
        color={('error')}
      > no cumple
      </SeverityPill>);

    }

  } else if (procesado == 2) {
    return (<SeverityPill
      color={('info')}
    > manual
    </SeverityPill>);
  }
}
export default formatVeredict;