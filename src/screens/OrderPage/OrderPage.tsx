import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Grid,
  Button,
  Chip,
  TextField,
  InputAdornment,
  AppBar,
  Toolbar,
  IconButton,
} from '@mui/material';
import {
  Search as SearchIcon,
  ShoppingCart as ShoppingCartIcon,
  Person as PersonIcon,
  FilterList as FilterIcon,
  Add as AddIcon,
  Remove as RemoveIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  rating: number;
}

export const OrderPage = (): JSX.Element => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [quantities, setQuantities] = useState<{ [key: number]: number }>({});

  const categories = ['All', 'Pizza', 'Burger', 'Pasta', 'Dessert', 'Drinks'];

  const menuItems: MenuItem[] = [
    {
      id: 1,
      name: 'Margherita Pizza',
      description: 'Fresh tomatoes, mozzarella, basil',
      price: 850,
      image: '/rectangle-41.png',
      category: 'Pizza',
      rating: 4.5,
    },
    {
      id: 2,
      name: 'Chicken Burger',
      description: 'Grilled chicken, lettuce, tomato, mayo',
      price: 650,
      image: '/rectangle-41-1.png',
      category: 'Burger',
      rating: 4.3,
    },
    {
      id: 3,
      name: 'Pasta Carbonara',
      description: 'Creamy pasta with bacon and parmesan',
      price: 750,
      image: '/rectangle-41-2.png',
      category: 'Pasta',
      rating: 4.7,
    },
    {
      id: 4,
      name: 'Chocolate Cake',
      description: 'Rich chocolate cake with cream',
      price: 450,
      image: '/rectangle-41-3.png',
      category: 'Dessert',
      rating: 4.8,
    },
  ];

  const filteredItems = menuItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const updateQuantity = (itemId: number, change: number) => {
    setQuantities(prev => ({
      ...prev,
      [itemId]: Math.max(0, (prev[itemId] || 0) + change)
    }));
  };

  const addToCart = (item: MenuItem) => {
    const quantity = quantities[item.id] || 1;
    // Here you would typically add to cart context/state
    console.log(`Added ${quantity} ${item.name} to cart`);
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f5f5f5' }}>
      {/* Header */}
      <AppBar position="sticky" sx={{ bgcolor: '#FF7622' }}>
        <Toolbar>
          <Box component="img" src="/logo-1.svg" alt="Logo" sx={{ height: 40, mr: 2 }} />
          <Typography variant="h6" sx={{ flexGrow: 1, color: '#090E1A' }}>
            Order Food
          </Typography>
          <IconButton color="inherit" onClick={() => navigate('/cart')}>
            <ShoppingCartIcon sx={{ color: '#090E1A' }} />
          </IconButton>
          <IconButton color="inherit" onClick={() => navigate('/login')}>
            <PersonIcon sx={{ color: '#090E1A' }} />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        {/* Search and Filter */}
        <Box sx={{ mb: 4 }}>
          <TextField
            fullWidth
            placeholder="Search for food items..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
            sx={{ mb: 3 }}
          />

          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', alignItems: 'center' }}>
            <FilterIcon sx={{ mr: 1 }} />
            {categories.map((category) => (
              <Chip
                key={category}
                label={category}
                onClick={() => setSelectedCategory(category)}
                color={selectedCategory === category ? 'primary' : 'default'}
                variant={selectedCategory === category ? 'filled' : 'outlined'}
              />
            ))}
          </Box>
        </Box>

        {/* Menu Items */}
        <Grid container spacing={3}>
          {filteredItems.map((item) => (
            <Grid item xs={12} sm={6} md={4} key={item.id}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardMedia
                  component="img"
                  height="200"
                  image={item.image}
                  alt={item.name}
                />
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h6" gutterBottom>
                    {item.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {item.description}
                  </Typography>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Typography variant="h6" color="primary">
                      Rs. {item.price}
                    </Typography>
                    <Chip label={`★ ${item.rating}`} size="small" color="warning" />
                  </Box>
                  
                  {/* Quantity Controls */}
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <IconButton
                        size="small"
                        onClick={() => updateQuantity(item.id, -1)}
                        disabled={!quantities[item.id]}
                      >
                        <RemoveIcon />
                      </IconButton>
                      <Typography sx={{ minWidth: 20, textAlign: 'center' }}>
                        {quantities[item.id] || 0}
                      </Typography>
                      <IconButton
                        size="small"
                        onClick={() => updateQuantity(item.id, 1)}
                      >
                        <AddIcon />
                      </IconButton>
                    </Box>
                    
                    <Button
                      variant="contained"
                      size="small"
                      onClick={() => addToCart(item)}
                      disabled={!quantities[item.id]}
                    >
                      Add to Cart
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {filteredItems.length === 0 && (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h6" color="text.secondary">
              No items found matching your search
            </Typography>
          </Box>
        )}
      </Container>
    </Box>
  );
};