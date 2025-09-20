import React from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Paper,
} from '@mui/material';
import {
  Block as BlockIcon,
  Home as HomeIcon,
  ArrowBack as ArrowBackIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

export const UnauthorizedPage = (): JSX.Element => {
  const navigate = useNavigate();
  const { userProfile, logout } = useAuth();

  const handleGoHome = () => {
    navigate('/');
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f5f5f5', py: 8 }}>
      <Container maxWidth="sm">
        <Paper elevation={3} sx={{ p: 6, textAlign: 'center', borderRadius: 2 }}>
          <Box sx={{ mb: 4 }}>
            <BlockIcon sx={{ fontSize: 80, color: 'error.main', mb: 2 }} />
            <Typography variant="h3" gutterBottom sx={{ fontWeight: 'bold', color: '#090E1A' }}>
              Access Denied
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
              You don't have permission to access this page
            </Typography>
            {userProfile && (
              <Typography variant="body1" color="text.secondary">
                Your current role: <strong>{userProfile.role.replace('_', ' ').toUpperCase()}</strong>
              </Typography>
            )}
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, maxWidth: 300, mx: 'auto' }}>
            <Button
              variant="contained"
              startIcon={<HomeIcon />}
              onClick={handleGoHome}
              size="large"
            >
              Go to Home
            </Button>
            
            <Button
              variant="outlined"
              startIcon={<ArrowBackIcon />}
              onClick={handleGoBack}
              size="large"
            >
              Go Back
            </Button>

            {userProfile && (
              <Button
                variant="text"
                onClick={handleLogout}
                size="large"
                color="error"
              >
                Switch Account
              </Button>
            )}
          </Box>

          <Box sx={{ mt: 4, p: 3, bgcolor: '#f8f9fa', borderRadius: 1 }}>
            <Typography variant="body2" color="text.secondary">
              If you believe this is an error, please contact support or try logging in with a different account.
            </Typography>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};