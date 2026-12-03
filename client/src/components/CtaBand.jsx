import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { alpha } from '@mui/material/styles';
import CallRounded from '@mui/icons-material/CallRounded';
import { site } from '../config/site.js';
import { brand, radius } from '../theme.js';
import WhatsAppButton from './WhatsAppButton.jsx';

export default function CtaBand() {
  return (
    <Box component="section" aria-labelledby="cta-title" sx={{ py: { xs: 6, md: 8 } }}>
      <Container maxWidth="lg">
        <Box
          sx={{
            borderRadius: { xs: radius.xl, md: radius.xxl },
            px: { xs: 3, md: 8 },
            py: { xs: 5, md: 7 },
            color: '#fff',
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr auto' },
            gap: { xs: 3.5, md: 6 },
            alignItems: 'center',
            background: `linear-gradient(115deg, ${brand.violetDark} 0%, ${brand.violet} 55%, #4868F8 100%)`,
          }}
        >
          <Box>
            <Typography id="cta-title" variant="h2" component="h2" sx={{ color: '#fff' }}>
              ¿Tu caldera necesita atención?
            </Typography>
            <Typography variant="subtitle1" component="p" sx={{ mt: 1.5, maxWidth: 520, color: alpha('#fff', 0.9) }}>
              Escríbenos y te ayudamos a definir el servicio que necesitas. Cotiza sin compromiso.
            </Typography>
          </Box>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
            <WhatsAppButton size="large" />
            <Button
              size="large"
              variant="outlined"
              href={`tel:${site.phone.tel}`}
              startIcon={<CallRounded />}
              sx={{
                color: '#fff',
                borderColor: alpha('#fff', 0.6),
                '&:hover': { borderColor: '#fff', bgcolor: alpha('#fff', 0.1) },
              }}
            >
              Llamar
            </Button>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
