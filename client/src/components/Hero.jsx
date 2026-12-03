import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { alpha } from '@mui/material/styles';
import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded';
import { site } from '../config/site.js';
import { brand, serif } from '../theme.js';
import { TourBackground, TourCard, useTour } from './HeroTour.jsx';
import WhatsAppButton from './WhatsAppButton.jsx';

/** Curva inferior que replica el pie de página de los reportes del cliente. */
function Arc() {
  return (
    <Box
      component="svg"
      viewBox="0 0 1440 140"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      sx={{ position: 'absolute', left: 0, bottom: -1, width: '100%', height: { xs: 64, md: 120 }, display: 'block' }}
    >
      <defs>
        <linearGradient id="arc-violet" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor={brand.violet} />
          <stop offset="1" stopColor={brand.violetLight} />
        </linearGradient>
        <linearGradient id="arc-blue" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor={brand.blue} />
          <stop offset="1" stopColor={brand.blueLight} />
        </linearGradient>
      </defs>
      <path d="M0 140V66Q720 -26 1440 30V140Z" fill="url(#arc-violet)" />
      <path d="M0 140V86Q720 6 1440 54V140Z" fill="url(#arc-blue)" />
      <path d="M0 140V106Q720 36 1440 80V140Z" fill="#FFFFFF" />
    </Box>
  );
}

export default function Hero() {
  const tour = useTour();

  return (
    <Box
      id="inicio"
      component="section"
      sx={{
        position: 'relative',
        overflow: 'hidden',
        color: '#fff',
        pt: { xs: 7, md: 11 },
        pb: { xs: 14, md: 22 },
        background: `linear-gradient(160deg, ${brand.night} 0%, ${brand.ink} 55%, ${brand.plum} 100%)`,
      }}
    >
      {/* Fondo: fotos del mini tour + capa oscura de marca que garantiza el contraste del texto */}
      <TourBackground tour={tour} />
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          inset: 0,
          background: {
            xs: [
              `radial-gradient(40rem 30rem at 100% -5%, ${alpha(brand.violet, 0.3)}, transparent 62%)`,
              `linear-gradient(180deg, ${alpha(brand.night, 0.8)} 0%, ${alpha(brand.ink, 0.72)} 50%, ${alpha(brand.night, 0.84)} 100%)`,
            ].join(', '),
            md: [
              `radial-gradient(52rem 36rem at 90% -10%, ${alpha(brand.violet, 0.3)}, transparent 62%)`,
              `linear-gradient(0deg, ${alpha(brand.night, 0.85)} 0%, transparent 36%)`,
              `linear-gradient(90deg, ${alpha(brand.night, 0.94)} 0%, ${alpha(brand.ink, 0.84)} 42%, ${alpha(brand.ink, 0.3)} 100%)`,
            ].join(', '),
          },
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative' }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1.15fr 0.85fr' },
            gap: { xs: 6, md: 8 },
            alignItems: 'center',
          }}
        >
          <Box>
            <Typography
              variant="overline"
              component="p"
              sx={{ color: brand.lavender, m: 0, display: 'inline-flex', alignItems: 'center', gap: 1.25 }}
            >
              <Box component="span" aria-hidden="true" sx={{ width: 28, height: 2, bgcolor: brand.lavender, borderRadius: 1 }} />
              Energía Mecánica Caldera
            </Typography>

            <Typography
              variant="h1"
              component="h1"
              sx={{ fontSize: 'clamp(2.25rem, 1.2rem + 4.2vw, 3.75rem)', mt: 2 }}
            >
              Mantenimiento de calderas que{' '}
              <Box
                component="span"
                sx={{
                  background: `linear-gradient(90deg, ${brand.lavender}, ${brand.ice})`,
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  color: 'transparent',
                }}
              >
                evita paros
              </Box>{' '}
              en tu operación
            </Typography>

            <Typography
              variant="subtitle1"
              component="p"
              sx={{ mt: 3, maxWidth: 560, fontSize: { xs: '1.0625rem', md: '1.1875rem' }, color: alpha('#fff', 0.82) }}
            >
              Servicio preventivo y correctivo, refacciones e instalación, y pruebas de seguridad, documentado con un
              reporte fotográfico de cada intervención.
            </Typography>

            {/* En 900–1199 px la columna es angosta: se apilan para que ningún botón se parta en dos líneas. */}
            <Stack
              direction={{ xs: 'column', sm: 'row', md: 'column', lg: 'row' }}
              spacing={1.5}
              sx={{ mt: 4.5, alignItems: { xs: 'stretch', sm: 'flex-start' } }}
            >
              <WhatsAppButton size="large" />
              <Button
                href="#contacto"
                size="large"
                variant="outlined"
                endIcon={<ArrowForwardRounded />}
                sx={{
                  color: '#fff',
                  borderColor: alpha('#fff', 0.5),
                  '&:hover': { borderColor: '#fff', bgcolor: alpha('#fff', 0.08) },
                }}
              >
                Solicitar cotización
              </Button>
            </Stack>

            <Typography
              sx={{ mt: 5, fontFamily: serif, fontStyle: 'italic', fontSize: '1.25rem', color: brand.ice }}
            >
              {site.tagline}
            </Typography>
          </Box>

          <TourCard tour={tour} sx={{ justifySelf: { md: 'end' }, alignSelf: 'end' }} />
        </Box>
      </Container>

      <Arc />
    </Box>
  );
}
