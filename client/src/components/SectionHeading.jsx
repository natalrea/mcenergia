import { alpha } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { brand } from '../theme.js';

/** Encabezado de sección: sobrelínea + título + subtítulo (para fondos claros u oscuros). */
export default function SectionHeading({ eyebrow, title, subtitle, light = false, align = 'left', sx }) {
  return (
    <Box
      sx={{
        maxWidth: 720,
        mx: align === 'center' ? 'auto' : 0,
        textAlign: align,
        mb: { xs: 5, md: 7 },
        ...sx,
      }}
    >
      {eyebrow && (
        <Typography variant="overline" component="p" sx={{ color: light ? brand.lavender : 'primary.main', m: 0 }}>
          {eyebrow}
        </Typography>
      )}
      <Typography variant="h2" component="h2" sx={{ color: light ? '#fff' : 'text.primary', mt: 0.5 }}>
        {title}
      </Typography>
      {subtitle && (
        <Typography
          variant="subtitle1"
          component="p"
          sx={{ mt: 1.5, color: light ? alpha('#fff', 0.8) : 'text.secondary' }}
        >
          {subtitle}
        </Typography>
      )}
    </Box>
  );
}
