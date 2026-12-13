import { useCallback, useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { alpha } from '@mui/material/styles';
import ChevronLeftRounded from '@mui/icons-material/ChevronLeftRounded';
import ChevronRightRounded from '@mui/icons-material/ChevronRightRounded';
import CloseRounded from '@mui/icons-material/CloseRounded';
import { srOnly } from '../lib/a11y.js';
import { brand, radius } from '../theme.js';

export default function Lightbox({ items, index, categoryLabel, onIndex, onClose }) {
  const [loaded, setLoaded] = useState(false);
  const item = items[index];

  useEffect(() => setLoaded(false), [item?.full]);

  const move = useCallback(
    (delta) => onIndex((index + delta + items.length) % items.length),
    [index, items.length, onIndex],
  );

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') move(1);
      if (e.key === 'ArrowLeft') move(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [move]);

  if (!item) return null;

  const navButton = (label, icon, delta, side) => (
    <IconButton
      aria-label={label}
      onClick={() => move(delta)}
      sx={{
        position: 'absolute',
        top: '50%',
        [side]: { xs: 8, sm: 16 },
        transform: 'translateY(-50%)',
        zIndex: 2,
        width: { xs: 40, sm: 48 },
        height: { xs: 40, sm: 48 },
        color: '#fff',
        bgcolor: alpha(brand.night, 0.62),
        border: `1px solid ${alpha('#fff', 0.24)}`,
        backdropFilter: 'blur(6px)',
        '&:hover': { bgcolor: brand.violet },
      }}
    >
      {icon}
    </IconButton>
  );

  return (
    <Dialog
      open
      onClose={onClose}
      fullWidth
      maxWidth="lg"
      aria-labelledby="lightbox-title"
      slotProps={{
        paper: {
          sx: {
            bgcolor: brand.night,
            borderRadius: radius.xl,
            overflow: 'hidden',
            m: { xs: 1, sm: 3 },
          },
        },
      }}
    >
      <DialogTitle id="lightbox-title" sx={srOnly}>
        Foto {index + 1} de {items.length}: {item.alt}
      </DialogTitle>
      <Box sx={{ position: 'relative', bgcolor: brand.night }}>
        <IconButton
          aria-label="Cerrar galería"
          onClick={onClose}
          sx={{
            position: 'absolute',
            top: { xs: 8, sm: 12 },
            right: { xs: 8, sm: 12 },
            zIndex: 3,
            color: '#fff',
            bgcolor: alpha(brand.night, 0.62),
            '&:hover': { bgcolor: brand.violet },
          }}
        >
          <CloseRounded />
        </IconButton>

        {items.length > 1 && (
          <>
            {navButton('Foto anterior', <ChevronLeftRounded />, -1, 'left')}
            {navButton('Foto siguiente', <ChevronRightRounded />, 1, 'right')}
          </>
        )}

        <Box sx={{ position: 'relative', minHeight: { xs: 260, sm: 420 }, bgcolor: brand.plum }}>
          {!loaded && <Box sx={{ position: 'absolute', inset: 0 }} />}
          <Box
            component="img"
            src={item.full}
            alt={item.alt}
            onLoad={() => setLoaded(true)}
            sx={{
              display: 'block',
              width: '100%',
              maxHeight: '76vh',
              objectFit: 'contain',
              opacity: loaded ? 1 : 0,
              transition: 'opacity 180ms ease',
              '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
            }}
          />
        </Box>

        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
            px: { xs: 2, sm: 3 },
            py: 2,
            color: '#fff',
            borderTop: `1px solid ${alpha('#fff', 0.12)}`,
          }}
        >
          <Typography variant="body2" sx={{ color: alpha('#fff', 0.88) }}>
            {categoryLabel} · {item.alt}
          </Typography>
          <Typography variant="caption" sx={{ color: alpha('#fff', 0.7), whiteSpace: 'nowrap' }}>
            {index + 1} / {items.length}
          </Typography>
        </Box>
      </Box>
    </Dialog>
  );
}
