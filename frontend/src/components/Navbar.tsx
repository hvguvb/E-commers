import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import Container from '@mui/material/Container';
import Avatar from '@mui/material/Avatar';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import AdbIcon from '@mui/icons-material/Adb';
import { useAuth } from '../context/Auth/AuthContext';
import Button from '@mui/material/Button';
import { useNavigate } from 'react-router-dom';
import ShoppingCart from '@mui/icons-material/ShoppingCart';
import Badge from '@mui/material/Badge';
import { useCart } from '../context/cart/CartContext';




function Navbar() {
  const navigate = useNavigate();
  const {cartItems} = useCart()
  const {userName,token,logout, isAuthenticated}= useAuth()
  const [anchorElUser, setAnchorElUser] = React.useState<null | HTMLElement>(null);
  const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCart = () => {
    navigate("/cart");
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };
const handleLogin = () => {
  navigate("/login");
}
  const handleMyOrders = () => {
    handleCloseUserMenu();
    navigate("/my-orders");
  };
  const handleLogout = () => {
    handleCloseUserMenu();
    logout();
    navigate("/login");
  };
    console.log ("from Navbar",{userName,token})
  return (
    <AppBar position="static">
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          <Box sx= {{display: "flex", flexDirection: "row" , justifyContent : "space-between",alignItems:"center",width :"100%"}}>
            <button  onClick={() => navigate("/")} style={{backgroundColor:"transparent",border:"none",cursor:"pointer"}}>
            <Box sx={{display:"flex",flexDirection: "row"}}>
              <AdbIcon sx={{ display: 'flex' , mr: 1 }} />
              <Typography
                variant="h6"
                noWrap
                component="a"
                sx={{
                  mr: 2,
                  display: { xs: 'none', md: 'flex' },
                  fontFamily: 'monospace',
                  fontWeight: 700,
                }}
                >
                Tech Store
              </Typography>
            </Box>
            </button>

          
          <Box sx={{ gap: 4, alignItems: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'row' }}>
            <IconButton aria-label = "cart" onClick = {handleCart}>
              <Badge badgeContent={cartItems.length} color="secondary">
              <ShoppingCart sx={{color : '#ffffff'}}/>
              </Badge>
            </IconButton>
            {isAuthenticated ?
             <>
             <Tooltip title="Open settings">
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2 }}>
                <Typography variant="h6">{userName || 'User'}</Typography>
                <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                  <Avatar
                    alt={userName || 'User'}
                    src="/static/images/avatar/2.jpg"
                  />
                </IconButton>
              </Box>
            </Tooltip>
            <Menu
              sx={{ mt: '45px' }}
              id="menu-appbar"
              anchorEl={anchorElUser}
              anchorOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              keepMounted
              transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              open={Boolean(anchorElUser)}
              onClose={handleCloseUserMenu}
            >
              <MenuItem onClick={handleMyOrders}>
                  <Typography>My Orders</Typography>
                </MenuItem>
              <MenuItem onClick={handleLogout}>
                  <Typography>Logout</Typography>
                </MenuItem>
              
            </Menu>
            </>:<Button variant="contained" color='success' onClick = {handleLogin} >
              Login
            </Button>}
            
          </Box>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
export default Navbar;
