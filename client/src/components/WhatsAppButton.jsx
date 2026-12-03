import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import WhatsApp from '@mui/icons-material/WhatsApp';
import { whatsappUrl } from '../config/site.js';
import { srOnly } from '../lib/a11y.js';
import { brand } from '../theme.js';

/**
 * Botón que abre WhatsApp con un mensaje precargado.
 * El verde está oscurecido (#0E7A43) para que el texto blanco cumpla contraste AA.
 */
export default function WhatsAppButton({ message, children = 'Cotizar por WhatsApp', sx, ...props }) {
  return (
    <Button
      variant="contained"
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      startIcon={<WhatsApp />}
      sx={{
        bgcolor: brand.whatsapp,
        color: '#fff',
        '&:hover': { bgcolor: brand.whatsappDark },
        ...sx,
      }}
      {...props}
    >
      {children}
      <Box component="span" sx={srOnly}>
        {' '}
        (se abre en una pestaña nueva)
      </Box>
    </Button>
  );
}
