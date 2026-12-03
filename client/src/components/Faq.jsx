import Box from '@mui/material/Box';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import ExpandMoreRounded from '@mui/icons-material/ExpandMoreRounded';
import { FAQ } from '../config/content.js';
import { brand, radius } from '../theme.js';
import SectionHeading from './SectionHeading.jsx';

/** Preguntas frecuentes con respuestas tomadas de la carta y de los reportes de servicio. */
export default function Faq() {
  return (
    <Box component="section" aria-label="Preguntas frecuentes" sx={{ py: { xs: 9, md: 13 } }}>
      <Container maxWidth="lg">
        <SectionHeading
          eyebrow="Preguntas frecuentes"
          title="Preguntas frecuentes sobre el servicio"
          subtitle="Respuestas claras antes de solicitarnos una cotización."
        />

        <Box sx={{ display: 'grid', gap: 1.5 }}>
          {FAQ.map(({ q, a }, index) => (
            <Accordion
              key={q}
              defaultExpanded={index === 0}
              disableGutters
              sx={{
                bgcolor: '#fff',
                border: `1px solid ${brand.outline}`,
                borderRadius: `${radius.md} !important`,
                '&:before': { display: 'none' },
                '&.Mui-expanded': { mx: 0, my: 0 },
              }}
            >
              <AccordionSummary expandIcon={<ExpandMoreRounded />} sx={{ px: { xs: 2, md: 3 }, py: 0.5 }}>
                {/* El Accordion ya envuelve el botón en un h3; evita un encabezado anidado. */}
                <Typography variant="subtitle1" component="span" sx={{ display: 'block', fontWeight: 600 }}>
                  {q}
                </Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ px: { xs: 2, md: 3 }, pt: 0, pb: 2.5 }}>
                <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 820 }}>
                  {a}
                </Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
