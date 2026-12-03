import { createTheme } from '@mui/material/styles';

/**
 * Colores muestreados del logo y del pie de página de los PDFs del cliente:
 *  - violeta/azul del monograma "MC"  (#5828F8 → #4868F8)
 *  - azul marino del subtítulo        (#181888)
 *  - curva inferior: violeta #5C34F6, azul #437AFB, fondo #0B0511–#251A44
 *  - lema "La Energía del Movimiento…" en celeste #C8E8F8
 * Contrastes (WCAG): violeta/blanco 6.8:1 · tinta/blanco 17.6:1 · celeste/noche 15.7:1.
 */
export const brand = {
  violet: '#5828F8',
  violetDark: '#4318C9',
  violetLight: '#7A4DFF',
  blue: '#3B7BFA',
  blueLight: '#5AA0FF',
  navy: '#181888',
  ink: '#1B1238',
  night: '#0B0511',
  plum: '#251A44',
  ice: '#C8E8F8',
  lavender: '#B9A8FF',
  tonal: '#EFEAFF', // contenedor tonal (Material 3 "primaryContainer")
  surface: '#F7F5FF', // superficie con tinte violeta
  outline: '#E2DCF5',
  // Verde de WhatsApp oscurecido para que el texto blanco cumpla AA (5.4:1).
  whatsapp: '#0E7A43',
  whatsappDark: '#0B6637',
};

/**
 * Escala de formas Material 3, en px.
 * OJO: en `sx`, un `borderRadius` numérico se MULTIPLICA por theme.shape.borderRadius (16),
 * así que `borderRadius: 7` daría 112px. Usa siempre estas constantes (strings).
 */
export const radius = { sm: '12px', md: '16px', lg: '24px', xl: '28px', xxl: '32px' };

export const serif ='"Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif';

const theme = createTheme({
  cssVariables: true,
  palette: {
    mode: 'light',
    primary: { main: brand.violet, dark: brand.violetDark, light: brand.lavender, contrastText: '#FFFFFF' },
    secondary: { main: '#2F6BEF', contrastText: '#FFFFFF' },
    background: { default: '#FFFFFF', paper: '#FFFFFF' },
    text: { primary: brand.ink, secondary: '#4A4560' },
    divider: brand.outline,
  },
  shape: { borderRadius: 16 },
  typography: {
    fontFamily: '"Roboto Flex Variable", Roboto, "Helvetica Neue", Arial, sans-serif',
    h1: { fontWeight: 700, lineHeight: 1.08, letterSpacing: '-0.025em' },
    h2: { fontWeight: 700, lineHeight: 1.15, letterSpacing: '-0.02em', fontSize: 'clamp(1.75rem, 1.2rem + 2vw, 2.5rem)' },
    h3: { fontWeight: 600, lineHeight: 1.25, letterSpacing: '-0.01em' },
    h4: { fontWeight: 600, lineHeight: 1.3 },
    h5: { fontWeight: 600, lineHeight: 1.3 },
    h6: { fontWeight: 600, lineHeight: 1.35, fontSize: '1.125rem' },
    subtitle1: { lineHeight: 1.6 },
    body1: { lineHeight: 1.65 },
    body2: { lineHeight: 1.6 },
    overline: { fontWeight: 700, letterSpacing: '0.12em', lineHeight: 1.6 },
    button: { textTransform: 'none', fontWeight: 600, letterSpacing: '0.01em' },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 999 },
        sizeLarge: { padding: '12px 28px', fontSize: '1rem' },
        sizeMedium: { padding: '8px 22px' },
      },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: { root: { borderRadius: 24 } },
    },
    MuiChip: {
      styleOverrides: { root: { fontWeight: 600 } },
    },
    MuiOutlinedInput: {
      styleOverrides: { root: { borderRadius: 14, backgroundColor: '#FFFFFF' } },
    },
    MuiDialog: {
      styleOverrides: { paper: { borderRadius: 28 } },
    },
    MuiFab: {
      styleOverrides: { root: { boxShadow: '0 6px 20px rgba(11, 5, 17, 0.28)' } },
    },
  },
});

export default theme;
