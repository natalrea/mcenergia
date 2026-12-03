import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { PILLARS } from '../config/content.js';
import { brand, radius } from '../theme.js';

export default function Pillars() {
  return (
    <Box component="section" aria-label="Por qué elegirnos" sx={{ pt: { xs: 2, md: 4 }, pb: { xs: 8, md: 12 } }}>
      <Container maxWidth="lg">
        <Box
          component="ul"
          sx={{
            listStyle: 'none',
            p: 0,
            m: 0,
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' },
            gap: { xs: 3, md: 4 },
          }}
        >
          {PILLARS.map(({ icon: Icon, title, text }) => (
            <Box component="li" key={title}>
              <Box
                sx={{
                  width: 52,
                  height: 52,
                  borderRadius: radius.md,
                  display: 'grid',
                  placeItems: 'center',
                  bgcolor: brand.tonal,
                  color: 'primary.main',
                  mb: 2,
                }}
              >
                <Icon />
              </Box>
              <Typography variant="h6" component="h2">
                {title}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
                {text}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
