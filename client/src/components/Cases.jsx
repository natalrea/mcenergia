import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { CASES } from '../config/content.js';
import { brand } from '../theme.js';
import SectionHeading from './SectionHeading.jsx';

export default function Cases() {
  return (
    <Box id="casos" component="section" sx={{ py: { xs: 9, md: 13 } }}>
      <Container maxWidth="lg">
        <SectionHeading
          eyebrow="Trabajos recientes"
          title="Servicios reales en hoteles, industria y centros deportivos"
          subtitle="Cada trabajo se entrega documentado. Estos son algunos ejemplos de lo que hacemos."
        />

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' }, gap: 3 }}>
          {CASES.map((c) => (
            <Card
              key={c.title + c.date}
              variant="outlined"
              component="article"
              sx={{ p: { xs: 3, md: 4 }, borderColor: brand.outline, display: 'flex', flexDirection: 'column' }}
            >
              <Stack direction="row" spacing={1.5} useFlexGap sx={{ alignItems: 'center', flexWrap: 'wrap' }}>
                <Chip
                  label={c.sector}
                  size="small"
                  sx={{ bgcolor: brand.tonal, color: brand.violetDark }}
                />
                <Typography variant="caption" color="text.secondary">
                  {c.date}
                </Typography>
              </Stack>

              <Typography variant="h5" component="h3" sx={{ mt: 2, fontSize: '1.25rem' }}>
                {c.title}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1.25 }}>
                {c.text}
              </Typography>

              <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', mt: 'auto', pt: 2.5 }}>
                {c.tags.map((t) => (
                  <Chip key={t} label={t} size="small" variant="outlined" sx={{ borderColor: brand.outline }} />
                ))}
              </Stack>
            </Card>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
