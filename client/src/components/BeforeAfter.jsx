import { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Typography from '@mui/material/Typography';
import { alpha } from '@mui/material/styles';
import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded';
import { BEFORE_AFTER } from '../config/content.js';
import { brand, radius } from '../theme.js';
import SectionHeading from './SectionHeading.jsx';

function Photo({ src, label, alt, accent = false }) {
  return (
    <Box
      component="figure"
      sx={{
        m: 0,
        position: 'relative',
        overflow: 'hidden',
        borderRadius: radius.lg,
        aspectRatio: '4 / 3',
        bgcolor: brand.plum,
        border: `1px solid ${alpha('#fff', 0.1)}`,
      }}
    >
      <Box
        component="img"
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
      />
      <Chip
        label={label}
        size="small"
        sx={{
          position: 'absolute',
          top: 14,
          left: 14,
          color: '#fff',
          bgcolor: accent ? brand.violet : alpha(brand.night, 0.8),
          backdropFilter: 'blur(6px)',
          letterSpacing: '0.04em',
        }}
      />
    </Box>
  );
}

export default function BeforeAfter({ onQuote }) {
  const [index, setIndex] = useState(0);
  const item = BEFORE_AFTER[index];

  return (
    <Box
      id="resultados"
      component="section"
      sx={{
        color: '#fff',
        py: { xs: 9, md: 13 },
        background: `linear-gradient(180deg, ${brand.night} 0%, ${brand.ink} 100%)`,
      }}
    >
      <Container maxWidth="lg">
        <SectionHeading
          light
          eyebrow="Resultados"
          title="Así queda una caldera después de nuestro mantenimiento"
          subtitle="Mantenimiento preventivo mayor: evidencia real, antes y después, tomada durante el servicio."
        />

        <Tabs
          value={index}
          onChange={(_, value) => setIndex(value)}
          variant="scrollable"
          scrollButtons="auto"
          allowScrollButtonsMobile
          aria-label="Casos de antes y después"
          sx={{
            mb: 3,
            minHeight: 0,
            '& .MuiTabs-indicator': { display: 'none' },
            '& .MuiTabs-scrollButtons': { color: '#fff' },
          }}
        >
          {BEFORE_AFTER.map((c) => (
            <Tab
              key={c.id}
              label={c.tab}
              id={`ba-tab-${c.id}`}
              disableRipple
              sx={{
                minHeight: 40,
                py: 0.75,
                mr: 1,
                borderRadius: 999,
                color: alpha('#fff', 0.85),
                border: `1px solid ${alpha('#fff', 0.24)}`,
                '&.Mui-selected': { color: '#fff', bgcolor: brand.violet, borderColor: brand.violet },
                '&:hover': { bgcolor: alpha('#fff', 0.08) },
                '&.Mui-selected:hover': { bgcolor: brand.violetDark },
              }}
            />
          ))}
        </Tabs>

        <Box
          role="tabpanel"
          id={`ba-panel-${item.id}`}
          aria-labelledby={`ba-tab-${item.id}`}
          tabIndex={0}
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: '1fr 1fr 0.85fr' },
            gap: 2.5,
          }}
        >
          <Photo src={item.before} label="Antes" alt={`Antes: ${item.title}`} />
          <Photo src={item.after} label="Después" accent alt={`Después: ${item.title}`} />

          <Box
            aria-live="polite"
            sx={{
              gridColumn: { sm: '1 / -1', lg: 'auto' },
              p: { xs: 3, md: 3.5 },
              borderRadius: radius.lg,
              bgcolor: alpha('#fff', 0.06),
              border: `1px solid ${alpha('#fff', 0.12)}`,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'flex-start',
              gap: 2,
            }}
          >
            <Typography variant="h6" component="h3" sx={{ color: '#fff' }}>
              {item.title}
            </Typography>
            <Typography variant="body2" sx={{ color: alpha('#fff', 0.82) }}>
              {item.text}
            </Typography>
            <Button
              href="#contacto"
              variant="contained"
              onClick={() => onQuote('mantenimiento-mayor')}
              endIcon={<ArrowForwardRounded />}
              sx={{ mt: 0.5 }}
            >
              Cotizar mantenimiento mayor
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
