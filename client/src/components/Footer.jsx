import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { alpha } from '@mui/material/styles';
import { NAV, SERVICES } from '../config/content.js';
import { addressLines, site, whatsappUrl } from '../config/site.js';
import { brand, serif } from '../theme.js';

const linkSx = {
  display: 'inline-block',
  py: '4px', // área táctil ≥24px (WCAG 2.2, 2.5.8)
  color: alpha('#fff', 0.82),
  textDecorationColor: alpha('#fff', 0.4),
  '&:hover': { color: '#fff' },
};

function Column({ title, children }) {
  return (
    <Box>
      <Typography variant="overline" component="h2" sx={{ color: brand.lavender, m: 0 }}>
        {title}
      </Typography>
      <Stack component="ul" spacing={1.25} sx={{ listStyle: 'none', p: 0, m: 0, mt: 1.5 }}>
        {children}
      </Stack>
    </Box>
  );
}

export default function Footer({ onOpenPrivacy }) {
  const year = new Date().getFullYear();

  return (
    <Box
      component="footer"
      sx={{
        color: '#fff',
        pt: { xs: 7, md: 9 },
        // Espacio extra abajo para que el botón flotante de WhatsApp (≈64px + margen)
        // nunca tape el último renglón (aviso de privacidad / copyright).
        pb: 'calc(96px + env(safe-area-inset-bottom, 0px))',
        background: `linear-gradient(180deg, ${brand.ink} 0%, ${brand.night} 100%)`,
        borderTop: '4px solid transparent',
        borderImage: `linear-gradient(90deg, ${brand.violet}, ${brand.blue}) 1`,
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: '1.4fr 1fr 1fr 1.2fr' },
            gap: { xs: 5, md: 6 },
          }}
        >
          <Box>
            <Box
              component="img"
              src="/img/logo-light.webp"
              alt={site.name}
              width={300}
              height={137}
              sx={{ height: 72, width: 'auto', display: 'block' }}
            />
            <Typography sx={{ mt: 2, fontFamily: serif, fontStyle: 'italic', fontSize: '1.2rem', color: brand.ice }}>
              {site.tagline}
            </Typography>
            <Typography variant="body2" sx={{ mt: 1.5, color: alpha('#fff', 0.7), maxWidth: 300 }}>
              Mantenimiento, refacciones, pruebas de seguridad y sistemas de vapor para calderas industriales.
            </Typography>
          </Box>

          <Column title="Navegación">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} underline="hover" sx={linkSx}>
                  {n.label}
                </Link>
              </li>
            ))}
          </Column>

          <Column title="Servicios">
            {SERVICES.map((s) => (
              <li key={s.id}>
                <Link href="#servicios" underline="hover" sx={linkSx}>
                  {s.title}
                </Link>
              </li>
            ))}
          </Column>

          <Column title="Contacto">
            <li>
              <Link href={whatsappUrl()} target="_blank" rel="noopener noreferrer" underline="hover" sx={linkSx}>
                WhatsApp {site.phone.display}
              </Link>
            </li>
            <li>
              <Link href={`tel:${site.phone.tel}`} underline="hover" sx={linkSx}>
                Tel. {site.phone.display}
              </Link>
            </li>
            {site.phoneGerencia && (
              <li>
                <Link href={`tel:${site.phoneGerencia.tel}`} underline="hover" sx={linkSx}>
                  Gerencia {site.phoneGerencia.display}
                </Link>
              </li>
            )}
            <li>
              <Link href={`mailto:${site.email}`} underline="hover" sx={{ ...linkSx, overflowWrap: 'anywhere' }}>
                {site.email}
              </Link>
            </li>
            <Box component="li" sx={{ color: alpha('#fff', 0.82), fontSize: '0.875rem' }}>
              <address style={{ fontStyle: 'normal' }}>
                {addressLines().map((l) => (
                  <div key={l}>{l}</div>
                ))}
              </address>
            </Box>
          </Column>
        </Box>

        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1}
          sx={{ justifyContent: 'space-between', mt: 7, pt: 3, borderTop: `1px solid ${alpha('#fff', 0.14)}` }}
        >
          <Typography variant="body2" sx={{ color: alpha('#fff', 0.7) }}>
            © {year} {site.name}. Todos los derechos reservados.
          </Typography>
          <Link
            component="button"
            type="button"
            onClick={onOpenPrivacy}
            underline="hover"
            sx={{ ...linkSx, fontSize: '0.875rem', alignSelf: { xs: 'flex-start', sm: 'auto' } }}
          >
            Aviso de privacidad
          </Link>
        </Stack>
      </Container>
    </Box>
  );
}
