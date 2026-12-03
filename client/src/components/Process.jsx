import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { STEPS } from '../config/content.js';
import { brand, radius } from '../theme.js';
import SectionHeading from './SectionHeading.jsx';

export default function Process() {
  return (
    <Box id="proceso" component="section" sx={{ bgcolor: brand.surface, py: { xs: 9, md: 13 } }}>
      <Container maxWidth="lg">
        <SectionHeading
          eyebrow="Proceso"
          title="Un proceso claro, de la cotización al reporte"
          subtitle="Sabes qué se hará, cuándo y con qué resultado."
        />

        <Box
          component="ol"
          sx={{
            listStyle: 'none',
            p: 0,
            m: 0,
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' },
            gap: { xs: 3, md: 4 },
          }}
        >
          {STEPS.map(({ icon: Icon, title, text }, i) => (
            <Box
              component="li"
              key={title}
              sx={{
                position: 'relative',
                bgcolor: '#fff',
                border: `1px solid ${brand.outline}`,
                borderRadius: radius.lg,
                p: 3.5,
              }}
            >
              <Typography
                aria-hidden="true"
                sx={{
                  position: 'absolute',
                  top: 16,
                  right: 22,
                  fontSize: '3rem',
                  fontWeight: 800,
                  lineHeight: 1,
                  color: brand.tonal,
                  userSelect: 'none',
                }}
              >
                {i + 1}
              </Typography>
              <Box
                sx={{
                  width: 52,
                  height: 52,
                  borderRadius: radius.md,
                  display: 'grid',
                  placeItems: 'center',
                  bgcolor: brand.violet,
                  color: '#fff',
                  mb: 2.5,
                }}
              >
                <Icon />
              </Box>
              <Typography variant="overline" component="p" sx={{ m: 0, color: 'primary.main' }}>
                Paso {i + 1}
              </Typography>
              <Typography variant="h6" component="h3" sx={{ mt: 0.25 }}>
                {title}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                {text}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
