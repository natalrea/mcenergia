import { useEffect, useMemo, useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ButtonBase from '@mui/material/ButtonBase';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { alpha } from '@mui/material/styles';
import ExpandMoreRounded from '@mui/icons-material/ExpandMoreRounded';
import { GALLERY, GALLERY_CATEGORIES } from '../config/gallery.js';
import { brand, radius } from '../theme.js';
import SectionHeading from './SectionHeading.jsx';
import Lightbox from './Lightbox.jsx';

const PER_PAGE = 6;

export default function Gallery({ initialCategory }) {
  const [category, setCategory] = useState(initialCategory || 'preventivo');
  const [visible, setVisible] = useState(PER_PAGE);
  const [selected, setSelected] = useState(null);

  // Solo reacciona cuando cambia la petición desde una tarjeta de servicio.
  useEffect(() => {
    if (initialCategory) {
      setCategory(initialCategory);
      setVisible(PER_PAGE);
      setSelected(null);
    }
  }, [initialCategory]);

  const items = useMemo(() => GALLERY.filter((item) => item.category === category), [category]);
  const label = GALLERY_CATEGORIES.find((c) => c.id === category)?.label || '';

  const choose = (id) => {
    setCategory(id);
    setVisible(PER_PAGE);
    setSelected(null);
  };

  return (
    <Box id="galeria" component="section" sx={{ bgcolor: brand.surface, py: { xs: 9, md: 13 } }}>
      <Container maxWidth="lg">
        <SectionHeading
          eyebrow="Galería"
          title="Evidencia real, organizada por servicio"
          subtitle="Fotos de mantenimientos, instalaciones y documentación técnica."
        />

        <Box
          component="div"
          role="group"
          aria-label="Filtrar fotos por servicio"
          sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 4 }}
        >
          {GALLERY_CATEGORIES.map((cat) => (
            <Chip
              key={cat.id}
              label={`${cat.label} · ${cat.count}`}
              onClick={() => choose(cat.id)}
              aria-pressed={category === cat.id}
              sx={{
                px: 0.75,
                border: `1px solid ${category === cat.id ? brand.violet : brand.outline}`,
                bgcolor: category === cat.id ? brand.violet : '#fff',
                color: category === cat.id ? '#fff' : 'text.secondary',
                '&:hover': { bgcolor: category === cat.id ? brand.violetDark : brand.tonal },
              }}
            />
          ))}
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(3, 1fr)', lg: 'repeat(4, 1fr)' },
            gap: { xs: 1.5, md: 2 },
          }}
        >
          {items.slice(0, visible).map((item) => (
            <Box key={item.id} component="figure" sx={{ m: 0 }}>
              <ButtonBase
                onClick={() => setSelected(items.indexOf(item))}
                aria-label={`Ampliar foto: ${item.alt}`}
                sx={{
                  display: 'block',
                  width: '100%',
                  borderRadius: radius.lg,
                  transition: 'transform 200ms, box-shadow 200ms',
                  '&:hover': { transform: 'translateY(-2px)', boxShadow: `0 10px 28px ${alpha(brand.ink, 0.14)}` },
                  '@media (prefers-reduced-motion: reduce)': {
                    transition: 'none',
                    '&:hover': { transform: 'none' },
                  },
                }}
              >
                <Box
                  sx={{
                    position: 'relative',
                    width: '100%',
                    aspectRatio: '4 / 3',
                    overflow: 'hidden',
                    borderRadius: radius.lg,
                    bgcolor: brand.plum,
                    border: `1px solid ${brand.outline}`,
                  }}
                >
                  <Box
                    component="img"
                    src={item.thumb}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                    decoding="async"
                    sx={{
                      display: 'block',
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 300ms ease',
                      '.MuiButtonBase-root:hover &': { transform: 'scale(1.03)' },
                      '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
                    }}
                  />
                </Box>
              </ButtonBase>
              <Typography
                component="figcaption"
                variant="caption"
                sx={{ display: 'block', mt: 1, color: 'text.secondary', lineHeight: 1.4 }}
              >
                {item.alt}
              </Typography>
            </Box>
          ))}
        </Box>

        {visible < items.length && (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
            <Button
              variant="outlined"
              onClick={() => setVisible((v) => v + PER_PAGE)}
              endIcon={<ExpandMoreRounded />}
            >
              Ver más fotos de {label.toLowerCase()}
            </Button>
          </Box>
        )}

        <Typography variant="body2" sx={{ color: 'text.secondary', mt: 4, textAlign: 'center' }}>
          {items.length} fotos en esta categoría · {GALLERY.length} en total
        </Typography>
      </Container>

      {selected !== null && (
        <Lightbox
          items={items}
          index={selected}
          categoryLabel={label}
          onIndex={setSelected}
          onClose={() => setSelected(null)}
        />
      )}
    </Box>
  );
}
