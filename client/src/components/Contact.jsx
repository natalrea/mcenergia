import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Container from '@mui/material/Container';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import CallRounded from '@mui/icons-material/CallRounded';
import EmailRounded from '@mui/icons-material/EmailRounded';
import OpenInNewRounded from '@mui/icons-material/OpenInNewRounded';
import PlaceRounded from '@mui/icons-material/PlaceRounded';
import WhatsApp from '@mui/icons-material/WhatsApp';
import { SERVICE_OPTIONS } from '../config/content.js';
import { addressLines, mapsUrl, site, whatsappUrl } from '../config/site.js';
import { srOnly } from '../lib/a11y.js';
import { brand, radius } from '../theme.js';
import SectionHeading from './SectionHeading.jsx';
import WhatsAppButton from './WhatsAppButton.jsx';

function InfoRow({ icon: Icon, label, children }) {
  return (
    <Stack direction="row" spacing={2} sx={{ alignItems: 'flex-start' }}>
      <Box
        sx={{
          width: 44,
          height: 44,
          flexShrink: 0,
          borderRadius: radius.sm,
          display: 'grid',
          placeItems: 'center',
          bgcolor: brand.tonal,
          color: 'primary.main',
        }}
      >
        <Icon fontSize="small" />
      </Box>
      <Box sx={{ minWidth: 0 }}>
        <Typography variant="caption" color="text.secondary" component="p" sx={{ m: 0, fontWeight: 600 }}>
          {label}
        </Typography>
        {children}
      </Box>
    </Stack>
  );
}

const linkSx = { display: 'inline-block', py: '2px', color: 'text.primary', fontWeight: 500, fontSize: '1.0625rem', overflowWrap: 'anywhere' };

export default function Contact({ preset, onOpenPrivacy }) {
  const lines = addressLines();
  const serviceLabel = preset?.service
    ? SERVICE_OPTIONS.find(({ id }) => id === preset.service)?.label
    : null;
  const message = serviceLabel
    ? `Hola, me interesa cotizar: ${serviceLabel}. ¿Podemos revisar los detalles de mi caldera?`
    : site.whatsapp.defaultMessage;

  return (
    <Box id="contacto" component="section" sx={{ bgcolor: brand.surface, py: { xs: 9, md: 13 } }}>
      <Container maxWidth="lg">
        <SectionHeading
          eyebrow="Contacto"
          title="Hablemos de tu caldera"
          subtitle="Escríbenos por WhatsApp y cuéntanos qué necesita tu equipo. Si puedes, comparte fotos para una cotización más precisa."
        />

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '5fr 7fr' },
            gap: { xs: 4, md: 6 },
            alignItems: 'start',
          }}
        >
          <Stack spacing={3.5}>
            <InfoRow icon={WhatsApp} label="WhatsApp">
              <Link href={whatsappUrl()} target="_blank" rel="noopener noreferrer" underline="hover" sx={linkSx}>
                {site.phone.display}
              </Link>
            </InfoRow>

            <InfoRow icon={CallRounded} label="Teléfono">
              <Link href={`tel:${site.phone.tel}`} underline="hover" sx={linkSx}>
                {site.phone.display}
              </Link>
              {site.phoneGerencia && (
                <Box>
                  <Link href={`tel:${site.phoneGerencia.tel}`} underline="hover" sx={linkSx}>
                    {site.phoneGerencia.display}
                  </Link>
                  <Typography component="span" variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                    {'(Gerencia)'}
                  </Typography>
                </Box>
              )}
            </InfoRow>

            <InfoRow icon={EmailRounded} label="Correo">
              <Link href={`mailto:${site.email}`} underline="hover" sx={linkSx}>
                {site.email}
              </Link>
            </InfoRow>

            <InfoRow icon={PlaceRounded} label="Dirección">
              <Box component="address" sx={{ ...linkSx, display: 'block', fontStyle: 'normal' }}>
                {lines.map((line) => (
                  <Box key={line}>{line}</Box>
                ))}
              </Box>
              <Button
                href={mapsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                size="small"
                endIcon={<OpenInNewRounded fontSize="small" />}
                sx={{ mt: 0.5, ml: -1 }}
              >
                Ver en Google Maps
                <Box component="span" sx={srOnly}>
                  {' '}
                  (se abre en una pestaña nueva)
                </Box>
              </Button>
            </InfoRow>

            <WhatsAppButton size="large" sx={{ alignSelf: 'flex-start' }}>
              Chatear por WhatsApp
            </WhatsAppButton>
          </Stack>

          <Card
            variant="outlined"
            sx={{
              p: { xs: 3, md: 5 },
              borderRadius: { xs: radius.xl, md: radius.xxl },
              borderColor: brand.outline,
              boxShadow: '0 16px 48px rgba(88, 40, 248, 0.08)',
            }}
          >
            <Typography variant="h4" component="h3" sx={{ fontSize: '1.5rem' }}>
              Cotiza por WhatsApp
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 1.5, maxWidth: 520 }}>
              Cuéntanos qué necesita tu caldera, la marca y el modelo. Si puedes, envíanos una foto de la placa o de
              la falla para que podamos revisar el caso con más precisión.
            </Typography>
            {serviceLabel && (
              <Typography variant="body2" sx={{ mt: 2, fontWeight: 600 }}>
                Servicio seleccionado: {serviceLabel}
              </Typography>
            )}
            <WhatsAppButton message={message} size="large" sx={{ mt: 3.5 }}>
              Enviar mensaje por WhatsApp
            </WhatsAppButton>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
              Al escribirnos aceptas nuestro{' '}
              <Link
                component="button"
                type="button"
                onClick={onOpenPrivacy}
                sx={{ fontSize: 'inherit', verticalAlign: 'baseline' }}
              >
                aviso de privacidad
              </Link>
              .
            </Typography>
          </Card>
        </Box>
      </Container>
    </Box>
  );
}
