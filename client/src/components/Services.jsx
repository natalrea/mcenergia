import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { alpha } from '@mui/material/styles';
import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded';
import CheckRounded from '@mui/icons-material/CheckRounded';
import PhotoCameraRounded from '@mui/icons-material/PhotoCameraRounded';
import { SERVICES, GALLERY_CATEGORIES } from '../config/content.js';
import { brand, radius } from '../theme.js';
import SectionHeading from './SectionHeading.jsx';

export default function Services({ onQuote, onShowGallery }) {
  const photoCount = (category) => GALLERY_CATEGORIES.find((c) => c.id === category)?.count || 0;

  return (
    <Box id="servicios" component="section" sx={{ bgcolor: brand.surface, py: { xs: 9, md: 13 } }}>
      <Container maxWidth="lg">
        <SectionHeading
          eyebrow="Servicios"
          title="Todo lo que tu caldera y tu cuarto de máquinas necesitan, con un solo proveedor"
          subtitle="De la rutina mensual a la reparación mayor, la combustión, las redes de vapor y el suministro de refacciones. Elige el servicio y cotiza en minutos."
        />

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' },
            gap: 3,
          }}
        >
          {SERVICES.map(({ id, icon: Icon, title, summary, points, galleryCategory }) => (
            <Card
              key={id}
              variant="outlined"
              component="article"
              sx={{
                p: { xs: 3, md: 3.5 },
                display: 'flex',
                flexDirection: 'column',
                borderColor: brand.outline,
                transition: 'transform 200ms, box-shadow 200ms, border-color 200ms',
                '&:hover': {
                  borderColor: alpha(brand.violet, 0.4),
                  boxShadow: `0 12px 32px ${alpha(brand.violet, 0.12)}`,
                  transform: 'translateY(-2px)',
                },
                '@media (prefers-reduced-motion: reduce)': { transition: 'none', '&:hover': { transform: 'none' } },
              }}
            >
              <Box
                sx={{
                  width: 56,
                  height: 56,
                  borderRadius: radius.md,
                  display: 'grid',
                  placeItems: 'center',
                  bgcolor: brand.tonal,
                  color: 'primary.main',
                  mb: 2.5,
                }}
              >
                <Icon />
              </Box>

              <Typography variant="h5" component="h3" sx={{ fontSize: '1.25rem' }}>
                {title}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                {summary}
              </Typography>

              <Stack component="ul" spacing={1} sx={{ listStyle: 'none', p: 0, m: 0, mt: 2.5, mb: 3 }}>
                {points.map((p) => (
                  <Stack key={p} component="li" direction="row" spacing={1.25} sx={{ alignItems: 'flex-start' }}>
                    <CheckRounded sx={{ fontSize: 18, mt: '3px', color: 'primary.main', flexShrink: 0 }} />
                    <Typography variant="body2">{p}</Typography>
                  </Stack>
                ))}
              </Stack>

              {photoCount(galleryCategory) > 0 && (
                <Button
                  component="a"
                  href="#galeria"
                  onClick={() => onShowGallery(galleryCategory)}
                  startIcon={<PhotoCameraRounded sx={{ fontSize: 18 }} />}
                  size="small"
                  sx={{ alignSelf: 'flex-start', ml: -1.5, mb: 1 }}
                  aria-label={`Ver fotos de: ${title}`}
                >
                  Ver {photoCount(galleryCategory)} fotos
                </Button>
              )}

              <Button
                href="#contacto"
                onClick={() => onQuote(id)}
                endIcon={<ArrowForwardRounded />}
                sx={{ mt: 'auto', alignSelf: 'flex-start', ml: -1.5 }}
                aria-label={`Cotizar: ${title}`}
              >
                Cotizar este servicio
              </Button>
            </Card>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
