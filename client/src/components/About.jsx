import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { ABOUT } from '../config/content.js';
import { brand, radius } from '../theme.js';
import SectionHeading from './SectionHeading.jsx';

/** Tarjeta reutilizable para los bloques de "Conócenos". */
function InfoCard({ items }) {
  return (
    <Box
      component="ul"
      sx={{
        listStyle: 'none',
        p: { xs: 3, md: 3.5 },
        m: 0,
        height: '100%',
        bgcolor: '#fff',
        border: `1px solid ${brand.outline}`,
        borderRadius: { xs: radius.xl, md: radius.xxl },
      }}
    >
      {items.map(({ label, icon: Icon, title, text }, index) => (
        <Box
          component="li"
          key={label}
          sx={{
            display: 'flex',
            gap: 2,
            alignItems: 'flex-start',
            py: index === 0 ? 0 : 3,
            borderTop: index === 0 ? 0 : `1px solid ${brand.outline}`,
          }}
        >
          <Box
            aria-hidden="true"
            sx={{
              width: 48,
              height: 48,
              flexShrink: 0,
              borderRadius: radius.md,
              display: 'grid',
              placeItems: 'center',
              bgcolor: brand.tonal,
              color: 'primary.main',
            }}
          >
            <Icon />
          </Box>
          <Box sx={{ minWidth: 0 }}>
            <Typography variant="overline" component="p" sx={{ m: 0, color: 'primary.main' }}>
              {label}
            </Typography>
            <Typography variant="h6" component="h3" sx={{ mt: 0.75, fontSize: '1.1rem' }}>
              {title}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
              {text}
            </Typography>
          </Box>
        </Box>
      ))}
    </Box>
  );
}

/**
 * "Conócenos": presentación a lo ancho y tres columnas equilibradas
 * (respaldo de la empresa / misión y visión) para no dejar huecos laterales.
 */
export default function About() {
  return (
    <Box
      id="conocenos"
      component="section"
      aria-label="Conócenos"
      sx={{ bgcolor: brand.surface, borderTop: `1px solid ${brand.outline}`, py: { xs: 9, md: 13 } }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))', lg: '0.95fr 1.1fr 1fr' },
            gap: { xs: 4, md: 3, lg: 4 },
            alignItems: 'stretch',
          }}
        >
          <Box sx={{ gridColumn: { md: '1 / -1', lg: 'auto' }, alignSelf: 'center' }}>
            <SectionHeading eyebrow={ABOUT.eyebrow} title={ABOUT.title} subtitle={ABOUT.subtitle} sx={{ mb: 2.5 }} />
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 560 }}>
              {ABOUT.lead}
            </Typography>
          </Box>

          <InfoCard items={ABOUT.company} />
          <InfoCard items={ABOUT.purpose} />
        </Box>
      </Container>
    </Box>
  );
}
