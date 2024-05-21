import { styled } from '@mui/material/styles';
import Tooltip, { tooltipClasses } from '@mui/material/Tooltip';
/**
 * Modo de uso:
 *   <LightTooltip title={item.nombre} placement="top">
 *   <span style={{ fontSize: '16px' }}>  {item.nombre.substring(0, 13)}</span>
 * </LightTooltip>
 * 
 * @param {string} title título de lo que se quiere hacer el toptip 
 * 
 */
export const LightTooltip = styled(({ className, ...props }) => (
  <Tooltip {...props} classes={{ popper: className }} />
))(({ theme }) => ({
  [`& .${tooltipClasses.tooltip}`]: {
    backgroundColor: theme.palette.common.white,
    color: 'rgba(0, 0, 0, 0.87)',
    boxShadow: theme.shadows[1],
    fontSize: 20,

  },
}));