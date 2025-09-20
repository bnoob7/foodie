import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  IconButton,
  Divider,
  TextField,
  AppBar,
  Toolbar,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Paper,
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  Add as AddIcon,
  Remove as RemoveIcon,
  Delete as DeleteIcon,
  LocalOffer as CouponIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export const CartPage = (): JSX.Element => {
  const navigate = useNavigate();
  const [couponCode, setCouponCode] = useState('');
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: 1,
      name: 'Margherita Pizza',
      price: 850,
      quantity: 2,
      image: '/rectangle-41.png',
    },
    {
      id: 2,
      name: 'Chicken Burger',
      price: 650,
      quantity: 1,
      image: '/rectangle-41-1.png',
    },
    {
      id: 3,
      name: 'Pasta Carbonara',
      price: 750,
      quantity: 1,
      image: '/rectangle-41-2.png',
    },
  ]);

  const updateQuantity = (id: number, change: number) => {
    setCartItems(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(0, item.quantity + change) }
          : item
      ).filter(item => item.quantity > 0)
    );
  };

  const removeItem = (id: number) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = 100;
  const discount = couponCode === 'SAVE10' ? subtotal * 0.1 : 0;
  const total = subtotal + deliveryFee - discount;

  const applyCoupon = () => {
    if (couponCode === 'SAVE10') {
      // Coupon applied successfully
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f5f5f5' }}>
      {/* Header */}
      <AppBar position="sticky" sx={{ bgcolor: '#FF7622' }}>
        <Toolbar>
          <IconButton edge="start" color="inherit" onClick={() => navigate(-1)}>
            <ArrowBackIcon sx={{ color: '#090E1A' }} />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1, color: '#090E1A' }}>
            Your Cart ({cartItems.length} items)
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        {cartItems.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h5" gutterBottom>
              Your cart is empty
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              Add some delicious items to get started
            </Typography>
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate('/order')}
            >
              Browse Menu
            </Button>
          </Box>
        ) : (
          <Grid container spacing={4}>
            {/* Cart Items */}
            <Grid item xs={12} md={8}>
              <Paper sx={{ p: 2 }}>
                <Typography variant="h6" gutterBottom>
                  Order Items
                </Typography>
                <List>
                  {cartItems.map((item, index) => (
                    <Box key={item.id}>
                      <ListItem
                        sx={{
                          py: 2,
                          alignItems: 'flex-start',
                        }}
                      >
                        <ListItemAvatar>
                          <Avatar
                            src={item.image}
                            alt={item.name}
                            sx={{ width: 60, height: 60, mr: 2 }}
                            variant="rounded"
                          />
                        </ListItemAvatar>
                        <ListItemText
                          primary={
                            <Typography variant="h6">
                              {item.name}
                            </Typography>
                          }
                          secondary={
                            <Box>
                              <Typography variant="body1" color="primary" sx={{ fontWeight: 'bold' }}>
                                Rs. {item.price}
                              </Typography>
                              <Box sx={{ display: 'flex', alignItems: 'center', mt: 1, gap: 2 }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                  <IconButton
                                    size="small"
                                    onClick={() => updateQuantity(item.id, -1)}
                                    sx={{ border: '1px solid #ddd' }}
                                  >
                                    <RemoveIcon />
                                  </IconButton>
                                  <Typography sx={{ minWidth: 30, textAlign: 'center', fontWeight: 'bold' }}>
                                    {item.quantity}
                                  </Typography>
                                  <IconButton
                                    size="small"
                                    onClick={() => updateQuantity(item.id, 1)}
                                    sx={{ border: '1px solid #ddd' }}
                                  >
                                    <AddIcon />
                                  </IconButton>
                                </Box>
                                <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                                  Rs. {item.price * item.quantity}
                                </Typography>
                              </Box>
                            </Box>
                          }
                        />
                        <IconButton
                          color="error"
                          onClick={() => removeItem(item.id)}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </ListItem>
                      {index < cartItems.length - 1 && <Divider />}
                    </Box>
                  ))}
                </List>
              </Paper>

              {/* Coupon Section */}
              <Paper sx={{ p: 2, mt: 2 }}>
                <Typography variant="h6" gutterBottom>
                  Apply Coupon
                </Typography>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <TextField
                    fullWidth
                    placeholder="Enter coupon code (try SAVE10)"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    InputProps={{
                      startAdornment: <CouponIcon sx={{ mr: 1, color: 'text.secondary' }} />,
                    }}
                  />
                  <Button
                    variant="outlined"
                    onClick={applyCoupon}
                    sx={{ minWidth: 120 }}
                  >
                    Apply
                  </Button>
                </Box>
              </Paper>
            </Grid>

            {/* Order Summary */}
            <Grid item xs={12} md={4}>
              <Paper sx={{ p: 3, position: 'sticky', top: 100 }}>
                <Typography variant="h6" gutterBottom>
                  Order Summary
                </Typography>
                
                <Box sx={{ mb: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography>Subtotal</Typography>
                    <Typography>Rs. {subtotal}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography>Delivery Fee</Typography>
                    <Typography>Rs. {deliveryFee}</Typography>
                  </Box>
                  {discount > 0 && (
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography color="success.main">Discount</Typography>
                      <Typography color="success.main">-Rs. {discount}</Typography>
                    </Box>
                  )}
                </Box>

                <Divider sx={{ my: 2 }} />

                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                  <Typography variant="h6">Total</Typography>
                  <Typography variant="h6" color="primary">
                    Rs. {total}
                  </Typography>
                </Box>

                <Button
                  variant="contained"
                  fullWidth
                  size="large"
                  sx={{ mb: 2 }}
                >
                  Proceed to Checkout
                </Button>

                <Button
                  variant="outlined"
                  fullWidth
                  onClick={() => navigate('/order')}
                >
                  Continue Shopping
                </Button>
              </Paper>
            </Grid>
          </Grid>
        )}
      </Container>
    </Box>
  );
};