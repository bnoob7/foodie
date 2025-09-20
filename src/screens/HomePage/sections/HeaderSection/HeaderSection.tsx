import React from "react";
import { Box, AppBar, Toolbar, Button, Avatar, Menu, MenuItem, Typography, Divider } from '@mui/material';
import { 
  ShoppingCart as ShoppingCartIcon, 
  Person as PersonIcon,
  Logout as LogoutIcon,
  AccountCircle as AccountIcon
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../../contexts/AuthContext';

export const HeaderSection = (): JSX.Element => {
  const navigate = useNavigate();
  const { currentUser, userProfile, logout } = useAuth();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const handleProfileMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleProfileMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = async () => {
    await logout();
    handleProfileMenuClose();
    navigate('/');
  };

  const handleProfile = () => {
    handleProfileMenuClose();
    navigate('/profile');
  };

  return (
    <>
      <AppBar position="sticky" sx={{ bgcolor: '#FF7622', zIndex: 50 }}>
        <Toolbar sx={{ maxWidth: '1100px', width: '100%', mx: 'auto', px: 2 }}>
          <Box 
            component="img" 
            src="/logo-1.svg" 
            alt="Logo" 
            sx={{ height: 40, cursor: 'pointer' }}
            onClick={() => navigate('/')}
          />

          <Box sx={{ flexGrow: 1 }} />

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
            <Button
              onClick={() => navigate('/order')}
              sx={{ 
                color: '#090E1A',
                '&:hover': { 
                  bgcolor: 'transparent',
                  color: 'rgba(9, 14, 26, 0.8)'
                }
              }}
            >
              Order
            </Button>

            <Button
              startIcon={<ShoppingCartIcon />}
              onClick={() => navigate('/cart')}
              sx={{ 
                color: '#090E1A',
                '&:hover': { 
                  bgcolor: 'transparent',
                  color: 'rgba(9, 14, 26, 0.8)'
                }
              }}
            >
              Cart
            </Button>

            {currentUser && userProfile ? (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Button
                  onClick={handleProfileMenuOpen}
                  sx={{ 
                    color: '#090E1A',
                    textTransform: 'none',
                    '&:hover': { 
                      bgcolor: 'transparent',
                      color: 'rgba(9, 14, 26, 0.8)'
                    }
                  }}
                  startIcon={
                    <Avatar 
                      sx={{ width: 32, height: 32 }}
                      src={userProfile.profileImage}
                    >
                      {userProfile.firstName[0]}{userProfile.lastName[0]}
                    </Avatar>
                  }
                >
                  {userProfile.firstName}
                </Button>
              </Box>
            ) : (
              <Button
                startIcon={<PersonIcon />}
                onClick={() => navigate('/login')}
                sx={{ 
                  color: '#090E1A',
                  '&:hover': { 
                    bgcolor: 'transparent',
                    color: 'rgba(9, 14, 26, 0.8)'
                  }
                }}
              >
                Login
              </Button>
            )}
          </Box>
        </Toolbar>
      </AppBar>

      {/* Profile Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleProfileMenuClose}
        onClick={handleProfileMenuClose}
        PaperProps={{
          elevation: 3,
          sx: {
            mt: 1.5,
            minWidth: 200,
            '& .MuiMenuItem-root': {
              px: 2,
              py: 1,
            },
          },
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        {userProfile && (
          <>
            <Box sx={{ px: 2, py: 1 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                {userProfile.displayName}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {userProfile.email}
              </Typography>
              <Typography variant="caption" color="primary">
                {userProfile.role.replace('_', ' ').toUpperCase()}
              </Typography>
            </Box>
            <Divider />
          </>
        )}
        
        <MenuItem onClick={handleProfile}>
          <AccountIcon sx={{ mr: 2 }} />
          My Profile
        </MenuItem>
        
        <MenuItem onClick={handleLogout}>
          <LogoutIcon sx={{ mr: 2 }} />
          Logout
        </MenuItem>
      </Menu>
    </>
  );
};
