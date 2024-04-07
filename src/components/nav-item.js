import NextLink from 'next/link';
import { useRouter } from 'next/router';
import PropTypes from 'prop-types';
import { Menu, MenuItem, ListItemIcon, ListItemText, Box, Button, ListItem } from '@mui/material';
import { useState, Fragment } from 'react';
import PopupState, { bindTrigger, bindMenu } from 'material-ui-popup-state';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';



const listStyles = {
  display: 'flex',
  mb: 0.5,
  py: 0,
  px: 2
}



const ConfigMenuButton = ({ href, icon, title }) => {
  const router = useRouter();
  const active = href ? (router.pathname === href) : false;
  const buttonStyle = {
    backgroundColor: active && 'rgba(255,255,255, 0.08)',
    borderRadius: 1,
    color: active ? 'secondary.main' : 'neutral.300',
    fontWeight: active && 'fontWeightBold',
    justifyContent: 'flex-start',
    px: 3,
    textAlign: 'left',
    textTransform: 'none',
    width: '100%',
    '& .MuiButton-startIcon': {
      color: active ? 'secondary.main' : 'neutral.400'
    },
    '&:hover': {
      backgroundColor: 'rgba(255,255,255, 0.08)'
    }
  }
  return (

    <NextLink href={href} passHref legacyBehavior sx={listStyles}>
      <Button
        component="a"
        startIcon={icon}
        disableRipple
        sx={buttonStyle}
      >
        <Box sx={{ flexGrow: 1 }}>
          {title}
        </Box>
      </Button>
    </NextLink>
  )
};

export const NavItem = ({ href, icon, title, children }) => {
  // const { href, icon, title, ...others } = props;
  const [anchorEL, setAnchorEL] = useState(null);

  const open = Boolean(anchorEL);
  const handleClick = (event) => { setAnchorEL(event.currentTarget) };
  const handleClose = () => { setAnchorEL(null) };
  const router = useRouter();
  const active = href ? (router.pathname === href) : false;

  const buttonStyle = {
    backgroundColor: active && 'rgba(255,255,255, 0.08)',
    borderRadius: 1,
    color: active ? 'secondary.main' : 'neutral.300',
    fontWeight: active && 'fontWeightBold',
    justifyContent: 'flex-start',
    px: 3,
    textAlign: 'left',
    textTransform: 'none',
    width: '100%',
    '& .MuiButton-startIcon': {
      color: active ? 'secondary.main' : 'neutral.400'
    },
    '&:hover': {
      backgroundColor: 'rgba(255,255,255, 0.08)'
    }
  }
  if (children) {
    return (
      <div>
         <Button
        id="config-button"
        sx={buttonStyle}
        aria-controls={open ? 'config-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
        onClick={handleClick}
        startIcon={icon}
        endIcon={<ExpandMoreIcon />}
      >
        {title}
      </Button>
   
        <Menu 
          id="config-menu"
          anchorEl={anchorEL}
          open={open}
          
          onClose={handleClose}
          MenuListProps={{
            'aria-labelledby': 'config-button',
          }}

          PaperProps={{sx:{buttonStyle, backgroundColor: '#0033A1'}}}
        >
          {children.map((child) => {

            return (
              <ListItem disableGutters  key={icon} sx={{ width: '100wv'}}>
                <ConfigMenuButton key={child.href} href={child.href} title={child.title} icon={child.icon}  ></ConfigMenuButton>
              </ListItem>
            )
          }
          )}
        </Menu>


      </div>
    )
  }


  return (
    <ListItem
      disableGutters
      sx={listStyles}
    >
      {href ? (
          <NextLink href={href} passHref legacyBehavior sx={listStyles}>
            <ConfigMenuButton key={icon} href={href} title={title} icon={icon} sx={listStyles} ></ConfigMenuButton>
          </NextLink>

        // <ConfigMenuButton href={href} icon={icon}  title={title}/>
        // {/* <NextLink href={href} passHref legacyBehavior>
        //   <Button
        //     component="a"
        //     startIcon={icon}
        //     disableRipple
        //     sx={{
        //       backgroundColor: active && 'rgba(255,255,255, 0.08)',
        //       borderRadius: 1,
        //       color: active ? 'secondary.main' : 'neutral.300',
        //       fontWeight: active && 'fontWeightBold',
        //       justifyContent: 'flex-start',
        //       px: 3,
        //       textAlign: 'left',
        //       textTransform: 'none',
        //       width: '100%',
        //       '& .MuiButton-startIcon': {
        //         color: active ? 'secondary.main' : 'neutral.400'
        //       },
        //       '&:hover': {
        //         backgroundColor: 'rgba(255,255,255, 0.08)'
        //       }
        //     }}
        //   >
        //     <Box sx={{ flexGrow: 1 }}>
        //       {title}
        //     </Box>
        //   </Button>
        // </NextLink> */}
      ) : (
        // Renderizamos solo el Button si href no existe
        <Button
        key={icon}
          startIcon={icon}
          disableRipple
          sx={{
            color: 'neutral.300',
            px: 3,
            width: '100%'
          }}
        >
          <Box sx={{ flexGrow: 1 }}>
            {title}
          </Box>
        </Button>
      )}
    </ListItem>
  );

};

NavItem.propTypes = {
  href: PropTypes.string,
  icon: PropTypes.node,
  title: PropTypes.string
};