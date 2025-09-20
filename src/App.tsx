// import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { AuthProvider } from './contexts/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { HomePage } from './screens/HomePage';
import { OrderPage } from './screens/OrderPage';
import { CartPage } from './screens/CartPage';
import { LoginPage } from './screens/LoginPage';
import { RegisterPage } from './screens/RegisterPage';
import { UnauthorizedPage } from './screens/UnauthorizedPage';

const theme = createTheme({
  palette: {
    primary: {
      main: '#FF7622', // foundationprimaryorange-500
    },
    secondary: {
      main: '#475834', // foundationsecondarygreen-400
    },
    text: {
      primary: '#090E1A', // foundation-blueb500
    },
  },
  typography: {
    fontFamily: '"Source Sans Pro", "Josefin Sans", Helvetica, sans-serif',
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/unauthorized" element={<UnauthorizedPage />} />
            
            {/* Protected Routes */}
            <Route 
              path="/order" 
              element={
                <ProtectedRoute>
                  <OrderPage />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/cart" 
              element={
                <ProtectedRoute>
                  <CartPage />
                </ProtectedRoute>
              } 
            />
            
            {/* Role-based Protected Routes */}
            <Route 
              path="/admin/*" 
              element={
                <ProtectedRoute requiredRoles={['admin']}>
                  <div>Admin Dashboard (Coming Soon)</div>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/restaurant/*" 
              element={
                <ProtectedRoute requiredRoles={['restaurant_owner', 'admin']}>
                  <div>Restaurant Dashboard (Coming Soon)</div>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/delivery/*" 
              element={
                <ProtectedRoute requiredRoles={['delivery_partner', 'admin']}>
                  <div>Delivery Dashboard (Coming Soon)</div>
                </ProtectedRoute>
              } 
            />
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;