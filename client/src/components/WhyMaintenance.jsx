import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { WHY_MAINTENANCE } from '../config/content.js';
import { brand, radius } from '../theme.js';
import SectionHeading from './SectionHeading.jsx';

/** Beneficios del mantenimiento preventivo, documentados en los reportes de servicio. */
export default function WhyMaintenance() {
  return (
    <Box component="section" aria-label="Por qué hacer mantenimiento preventivo" sx={{ py: { xs: 9, md: 13 } }}>
      <Container maxWidth="lg">
        <SectionHeading
          eyebrow="Mantenimiento preventivo"
          title="Por qué vale la pena mantener tu caldera"
          subtitle="Cada razón está respaldada por lo que encontramos y documentamos en campo."
        />

        <Box
          component="ul"
          sx={{
            listStyle: 'none',
            p: 0,
            m: 0,
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' },
            gap: { xs: 3, md: 4 },
          }}
        >
          {WHY_MAINTENANCE.map(({ icon: Icon, title, text }) => (
            <Box
              component="li"
              key={title}
              sx={{
                bgcolor: '#fff',
                border: `1px solid ${brand.outline}`,
                borderRadius: radius.lg,
                p: 3.5,
              }}
            >
              <Box
                aria-hidden="true"
                sx={{
                  width: 52,
                  height: 52,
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
              <Typography variant="h6" component="h3">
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
