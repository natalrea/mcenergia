import { useState } from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Toolbar from '@mui/material/Toolbar';
import useScrollTrigger from '@mui/material/useScrollTrigger';
import { alpha } from '@mui/material/styles';
import CloseRounded from '@mui/icons-material/CloseRounded';
import MenuRounded from '@mui/icons-material/MenuRounded';
import { NAV } from '../config/content.js';
import { site } from '../config/site.js';
import { brand, radius } from '../theme.js';
import WhatsAppButton from './WhatsAppButton.jsx';

export default function Header() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 8 });

  return (
    <>
      <AppBar
        position="sticky"
        color="inherit"
        elevation={0}
        sx={{
          bgcolor: alpha('#FFFFFF', 0.92),
          backdropFilter: 'saturate(180%) blur(12px)',
          borderBottom: `1px solid ${scrolled ? brand.outline : 'transparent'}`,
          transition: 'border-color 200ms',
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ minHeight: { xs: 68, md: 80 }, gap: 1.5 }}>
            <Box component="a" href="#inicio" sx={{ display: 'flex', alignItems: 'center', borderRadius: radius.sm }}>
              <Box
                component="img"
                src="/img/logo.webp"
                alt={site.name}
                width={300}
                height={137}
                sx={{ height: { xs: 50, md: 62 }, width: 'auto', display: 'block' }}
              />
            </Box>

            <Box sx={{ flex: 1 }} />

            <Box component="nav" aria-label="Principal" sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5 }}>
              {NAV.map((item) => (
                <Button
                  key={item.href}
                  href={item.href}
                  sx={{ color: 'text.primary', px: { md: 1.25, lg: 2 }, fontSize: { md: '0.9375rem', lg: '1rem' } }}
                >
                  {item.label}
                </Button>
              ))}
            </Box>

            <WhatsAppButton size="medium" sx={{ display: { xs: 'none', sm: 'inline-flex' } }}>
              WhatsApp
            </WhatsAppButton>

            <IconButton
              edge="end"
              aria-label="Abrir menú"
              onClick={() => setOpen(true)}
              sx={{ display: { md: 'none' }, color: 'text.primary' }}
            >
              <MenuRounded />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        slotProps={{ paper: { sx: { width: 'min(86vw, 320px)', borderRadius: '28px 0 0 28px', p: 1 } } }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
          <IconButton aria-label="Cerrar menú" onClick={() => setOpen(false)}>
            <CloseRounded />
          </IconButton>
        </Box>
        <List component="nav" aria-label="Menú móvil">
          {NAV.map((item) => (
            <ListItemButton
              key={item.href}
              component="a"
              href={item.href}
              onClick={() => setOpen(false)}
              sx={{ borderRadius: 999, px: 2.5 }}
            >
              <ListItemText primary={item.label} slotProps={{ primary: { sx: { fontWeight: 600 } } }} />
            </ListItemButton>
          ))}
        </List>
        <Divider sx={{ my: 1.5 }} />
        <Box sx={{ px: 2, pb: 2 }}>
          <WhatsAppButton fullWidth onClick={() => setOpen(false)}>
            Cotizar por WhatsApp
          </WhatsAppButton>
        </Box>
      </Drawer>
    </>
  );
}
