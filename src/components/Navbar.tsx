import { useState } from 'react';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  useTheme,
  useMediaQuery,
  Box,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Projects', path: '/projects' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const location = useLocation();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const isActive = (path: string) => location.pathname === path;

  const drawer = (
    <Box
      onClick={handleDrawerToggle}
      sx={{
        textAlign: 'center',
        p: 2,
      }}
    >
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 2,
        }}
      >
        <Typography
          variant="h6"
          sx={{ color: 'primary.main', fontWeight: 700 }}
        >
          ADIMY
        </Typography>
        <IconButton
          onClick={handleDrawerToggle}
          sx={{ color: 'primary.main' }}
        >
          <CloseIcon />
        </IconButton>
      </Box>
      <List sx={{ pt: 0 }}>
        {navItems.map((item) => (
          <ListItem key={item.label} disablePadding>
            <ListItemButton
              component={RouterLink}
              to={item.path}
              sx={{
                textAlign: 'center',
                py: 2,
                color: isActive(item.path) ? 'primary.main' : 'secondary.main',
                fontWeight: isActive(item.path) ? 700 : 500,
                transition: 'all 0.3s ease',
                borderBottom: '1px solid rgba(100, 255, 218, 0.1)',
                '&:hover': {
                  color: 'primary.main',
                  backgroundColor: 'rgba(100, 255, 218, 0.05)',
                },
              }}
            >
              <ListItemText primary={item.label} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <AppBar
      position="sticky"
      sx={{
        backgroundColor: 'background.default',
        backdropFilter: 'blur(10px)',
        backgroundImage: 'linear-gradient(135deg, rgba(10, 25, 47, 0.95), rgba(17, 34, 64, 0.95))',
        borderBottom: '1px solid',
        borderBottomColor: 'rgba(100, 255, 218, 0.1)',
        boxShadow: '0 4px 30px rgba(0, 0, 0, 0.3)',
      }}
    >
      <Toolbar
        sx={{
          justifyContent: 'space-between',
          py: 1,
        }}
      >
        {/* Logo */}
        <Typography
          variant="h6"
          component={RouterLink}
          to="/"
          sx={{
            color: 'primary.main',
            fontWeight: 700,
            fontSize: '1.4rem',
            letterSpacing: '2px',
            textDecoration: 'none',
            transition: 'all 0.3s ease',
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            '&:hover': {
              textShadow: '0 0 20px rgba(100, 255, 218, 0.5)',
            },
          }}
        >
          <Box
            sx={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: 'primary.main',
            }}
          />
          ADIMY
        </Typography>

        {isMobile ? (
          <>
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{
                color: 'primary.main',
                '&:hover': {
                  backgroundColor: 'rgba(100, 255, 218, 0.1)',
                },
              }}
            >
              <MenuIcon />
            </IconButton>
            <Drawer
              variant="temporary"
              anchor="right"
              open={mobileOpen}
              onClose={handleDrawerToggle}
              ModalProps={{
                keepMounted: true,
              }}
              sx={{
                '& .MuiDrawer-paper': {
                  boxSizing: 'border-box',
                  width: 280,
                  backgroundColor: 'background.paper',
                  borderLeft: '1px solid',
                  borderLeftColor: 'rgba(100, 255, 218, 0.1)',
                },
              }}
            >
              {drawer}
            </Drawer>
          </>
        ) : (
          <Box
            sx={{
              display: 'flex',
              gap: 1,
              alignItems: 'center',
            }}
          >
            {navItems.map((item) => (
              <Button
                key={item.label}
                component={RouterLink}
                to={item.path}
                sx={{
                  color: isActive(item.path) ? 'primary.main' : 'secondary.main',
                  fontWeight: isActive(item.path) ? 700 : 600,
                  fontSize: '0.95rem',
                  px: 2,
                  py: 1,
                  position: 'relative',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    color: 'primary.main',
                  },
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    width: isActive(item.path) ? '100%' : '0%',
                    height: '2px',
                    bottom: 0,
                    left: 0,
                    backgroundColor: 'primary.main',
                    transition: 'width 0.3s ease',
                  },
                  '&:hover::after': {
                    width: '100%',
                  },
                }}
              >
                {item.label}
              </Button>
            ))}
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Navbar; 