import Box from '@mui/material/Box';
import Fab from '@mui/material/Fab';
import useMediaQuery from '@mui/material/useMediaQuery';
import WhatsApp from '@mui/icons-material/WhatsApp';
import { whatsappUrl } from '../config/site.js';
import { brand } from '../theme.js';

/** Botón flotante de WhatsApp, siempre visible. En móvil es circular; en escritorio, extendido. */
export default function WhatsAppFab() {
  const wide = useMediaQuery('(min-width:600px)');

  return (
    <Box
      component="aside"
      aria-label="Contacto rápido"
      sx={{
        position: 'fixed',
        right: 'calc(16px + env(safe-area-inset-right, 0px))',
        bottom: 'calc(16px + env(safe-area-inset-bottom, 0px))',
        zIndex: (t) => t.zIndex.fab,
      }}
    >
      <Fab
        variant={wide ? 'extended' : 'circular'}
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escríbenos por WhatsApp (se abre en una pestaña nueva)"
        sx={{
          bgcolor: brand.whatsapp,
          color: '#fff',
          '&:hover': { bgcolor: brand.whatsappDark },
        }}
      >
        <WhatsApp sx={{ mr: wide ? 1 : 0 }} />
        {wide && 'WhatsApp'}
      </Fab>
    </Box>
  );
}
