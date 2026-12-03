import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { BRANDS, CLIENTS, PARTS, SECTORS } from '../config/content.js';
import { brand, radius } from '../theme.js';
import SectionHeading from './SectionHeading.jsx';

function Block({ title, children, ...rest }) {
  return (
    <Box {...rest}>
      <Typography variant="h6" component="h3" sx={{ mb: 2 }}>
        {title}
      </Typography>
      {children}
    </Box>
  );
}

/** Quién confía en MC: sectores que atiende, clientes destacados y marcas con las que trabaja. */
export default function Clients() {
  return (
    <Box id="clientes" component="section" sx={{ py: { xs: 9, md: 13 } }}>
      <Container maxWidth="lg">
        <SectionHeading
          eyebrow="Clientes y marcas"
          title="Empresas e instituciones que ya confían en nosotros"
          subtitle="Atendemos desde hoteles y clubes deportivos hasta industria, universidades y dependencias de gobierno."
        />

        <Stack spacing={{ xs: 6, md: 8 }}>
          <Block title="Clientes destacados">
            <Box
              component="ul"
              sx={{
                listStyle: 'none',
                p: 0,
                m: 0,
                display: 'grid',
                gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(3, 1fr)', md: 'repeat(4, 1fr)', lg: 'repeat(7, 1fr)' },
                gap: 2,
              }}
            >
              {CLIENTS.map(({ name, logo, width, height }) => (
                <Box
                  component="li"
                  key={name}
                  sx={{
                    bgcolor: '#fff',
                    border: `1px solid ${brand.outline}`,
                    borderRadius: radius.md,
                    height: 112,
                    p: 1.5,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                  }}
                >
                  <Box
                    component="img"
                    src={logo}
                    alt={name}
                    width={width}
                    height={height}
                    loading="lazy"
                    decoding="async"
                    // El contenedor fija el área y object-fit centra cada logo sin recortarlo.
                    sx={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
                  />
                </Box>
              ))}
            </Box>
          </Block>

          <Block title="Sectores que atendemos">
            <Stack component="ul" direction="row" useFlexGap spacing={1} sx={{ flexWrap: 'wrap', listStyle: 'none', p: 0, m: 0 }}>
              {SECTORS.map((s) => (
                <Box component="li" key={s}>
                  <Chip label={s} sx={{ bgcolor: brand.tonal, color: brand.violetDark }} />
                </Box>
              ))}
            </Stack>
          </Block>

          <Block title="Componentes que suministramos e instalamos">
            <Stack component="ul" direction="row" useFlexGap spacing={1} sx={{ flexWrap: 'wrap', listStyle: 'none', p: 0, m: 0 }}>
              {PARTS.map((part) => (
                <Box component="li" key={part}>
                  <Chip label={part} variant="outlined" sx={{ bgcolor: '#fff', borderColor: brand.outline, fontWeight: 600 }} />
                </Box>
              ))}
            </Stack>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 2, maxWidth: 720 }}>
              Trabajamos con componentes originales y certificados. Disponibilidad y especificaciones se confirman al
              solicitar una cotización.
            </Typography>
          </Block>

          <Block title="Marcas con las que tenemos experiencia">
            <Stack component="ul" direction="row" useFlexGap spacing={1} sx={{ flexWrap: 'wrap', listStyle: 'none', p: 0, m: 0 }}>
              {BRANDS.map((b) => (
                <Box component="li" key={b}>
                  <Chip label={b} variant="outlined" sx={{ bgcolor: '#fff', borderColor: brand.outline, fontWeight: 600 }} />
                </Box>
              ))}
            </Stack>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 2, maxWidth: 640 }}>
              Suministramos componentes originales y certificados para las principales marcas de la industria. Los
              nombres pertenecen a sus respectivos titulares.
            </Typography>
          </Block>
        </Stack>
      </Container>
    </Box>
  );
}
