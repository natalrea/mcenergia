import { useCallback, useState } from 'react';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import { alpha, keyframes } from '@mui/material/styles';
import ChevronLeftRounded from '@mui/icons-material/ChevronLeftRounded';
import ChevronRightRounded from '@mui/icons-material/ChevronRightRounded';
import PauseRounded from '@mui/icons-material/PauseRounded';
import PlayArrowRounded from '@mui/icons-material/PlayArrowRounded';
import { TOUR } from '../config/content.js';
import { srOnly } from '../lib/a11y.js';
import { brand, radius } from '../theme.js';

/** Duración de cada parada. La barra de progreso y el avance automático comparten este valor. */
export const SLIDE_MS = 5500;
const FADE_MS = 900;
const grow = keyframes`from { transform: scaleX(0); } to { transform: scaleX(1); }`;

/**
 * Estado compartido del "mini tour": lo usan el fondo (fotos) y la tarjeta (leyenda + controles),
 * que viven en lugares distintos del hero.
 */
export function useTour() {
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState(null); // null = según la preferencia del sistema
  const [hovering, setHovering] = useState(false);
  const [focusing, setFocusing] = useState(false);

  const count = TOUR.length;
  const wantsPlay = choice ?? !reduced; // con "reducir movimiento" no arranca solo
  const playing = wantsPlay && !hovering && !focusing;

  const go = useCallback((i) => setIndex(((i % count) + count) % count), [count]);

  return {
    index,
    count,
    current: TOUR[index],
    reduced,
    wantsPlay,
    playing,
    go,
    toggle: () => setChoice(!wantsPlay),
    // Pausa por ratón solo con puntero real (en táctil "hover" se queda pegado).
    onPointerEnter: (e) => e.pointerType === 'mouse' && setHovering(true),
    onPointerLeave: () => setHovering(false),
    // Pausa por foco solo si viene del teclado (con el clic del ratón no debe frenar el tour).
    onFocus: (e) => e.target.matches?.(':focus-visible') && setFocusing(true),
    onBlur: () => setFocusing(false),
    onKeyDown: (e) => {
      if (e.key === 'ArrowRight') go(index + 1);
      else if (e.key === 'ArrowLeft') go(index - 1);
    },
  };
}

/**
 * Fotos del tour como fondo de pantalla completa (decorativas: la leyenda las describe).
 * Fundido cruzado + zoom lento. Solo se anima opacidad/transform y se descargan 3 imágenes como máximo.
 */
export function TourBackground({ tour }) {
  // Solo en teléfonos las fotos 16:9 se recortaban demasiado como fondo de un hero muy alto;
  // ahí se muestran completas dentro de la tarjeta (TourMedia). En tablet y escritorio va el fondo.
  const showBackground = useMediaQuery('(min-width:600px)', { noSsr: true });
  // Mantén cargadas solo la actual, la anterior y la siguiente: el resto no pide red.
  const keep = new Set([
    tour.index,
    (tour.index - 1 + TOUR.length) % TOUR.length,
    (tour.index + 1) % TOUR.length,
  ]);

  if (!showBackground) return null;

  return (
    <Box aria-hidden="true" sx={{ position: 'absolute', inset: 0, overflow: 'hidden', bgcolor: brand.night }}>
      {TOUR.map((slide, i) => {
        if (!keep.has(i)) return null; // no dejes <img> vacíos en el DOM
        const active = i === tour.index;
        const { src, width, height, position } = slide.image;
        return (
          <Box
            key={slide.id}
            sx={{
              position: 'absolute',
              inset: 0,
              opacity: active ? 1 : 0,
              transform: active ? 'scale(1.12)' : 'scale(1.04)',
              willChange: 'opacity, transform',
              transition: tour.reduced
                ? 'none'
                : active
                  ? `opacity ${FADE_MS}ms ease, transform ${SLIDE_MS + 2 * FADE_MS}ms linear`
                  : // al salir: se desvanece y, ya invisible, el zoom vuelve a su punto de partida
                    `opacity ${FADE_MS}ms ease, transform 0s linear ${FADE_MS + 100}ms`,
            }}
          >
            <Box
              component="img"
              src={src}
              alt=""
              width={width}
              height={height}
              decoding="async"
              fetchPriority={active ? 'high' : 'low'}
              sx={{
                display: 'block',
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: position,
                filter: 'saturate(1.04)',
              }}
            />
          </Box>
        );
      })}
    </Box>
  );
}

/**
 * Versión para teléfonos: la misma foto, pero contenida en su encuadre 16:9.
 * Así no se recorta al extremo como ocurría al usarla de fondo del hero.
 */
function TourMedia({ tour }) {
  const keep = new Set([
    tour.index,
    (tour.index - 1 + TOUR.length) % TOUR.length,
    (tour.index + 1) % TOUR.length,
  ]);

  return (
    <Box
      aria-hidden="true"
      sx={{
        position: 'relative',
        aspectRatio: '16 / 9',
        mx: -2.25,
        mt: -2.25,
        mb: 1.75,
        bgcolor: brand.night,
      }}
    >
      {TOUR.map((slide, i) => {
        if (!keep.has(i)) return null; // no dejes <img> vacíos en el DOM
        const active = i === tour.index;
        const { src, width, height, position } = slide.image;
        return (
          <Box
            key={slide.id}
            sx={{
              position: 'absolute',
              inset: 0,
              opacity: active ? 1 : 0,
              transition: tour.reduced ? 'none' : `opacity ${FADE_MS}ms ease`,
            }}
          >
            <Box
              component="img"
              src={src}
              alt=""
              width={width}
              height={height}
              decoding="async"
              fetchPriority={active ? 'high' : 'low'}
              sx={{
                display: 'block',
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: position,
              }}
            />
          </Box>
        );
      })}
    </Box>
  );
}

const fade = keyframes`from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; }`;

/** Leyenda de la parada actual + barras de progreso (clicables) + controles. */
export function TourCard({ tour, sx }) {
  const { index, count, current, playing, wantsPlay, reduced, go } = tour;
  const mobile = useMediaQuery('(max-width:599.95px)', { noSsr: true });

  return (
    <Box
      role="region"
      aria-roledescription="carrusel"
      aria-label="Mini tour de mantenimientos"
      onPointerEnter={tour.onPointerEnter}
      onPointerLeave={tour.onPointerLeave}
      onFocus={tour.onFocus}
      onBlur={tour.onBlur}
      onKeyDown={tour.onKeyDown}
      sx={{
        width: '100%',
        maxWidth: 430,
        p: { xs: 2.25, md: 2.75 },
        borderRadius: radius.xl,
        overflow: 'hidden',
        bgcolor: alpha(brand.night, 0.58),
        border: `1px solid ${alpha('#fff', 0.18)}`,
        backdropFilter: 'blur(14px)',
        boxShadow: `0 24px 60px ${alpha('#000', 0.4)}`,
        ...sx,
      }}
    >
      {mobile && <TourMedia tour={tour} />}

      {/* Barras de progreso estilo "stories": cada una es un botón para saltar a esa parada */}
      <Box sx={{ display: 'flex', gap: 0.5, mx: -0.25, mt: mobile ? 1.5 : 0 }}>
        {TOUR.map((slide, i) => (
          <ButtonBase
            key={slide.id}
            onClick={() => go(i)}
            aria-label={`Ir a la parada ${i + 1}: ${slide.title}`}
            aria-current={i === index ? 'true' : undefined}
            sx={{ flex: 1, height: 24, alignItems: 'center', borderRadius: 1 }}
          >
            <Box
              sx={{
                position: 'relative',
                width: '100%',
                height: 4,
                borderRadius: 2,
                overflow: 'hidden',
                bgcolor: alpha('#fff', i === index ? 0.45 : 0.26),
              }}
            >
              <Box
                onAnimationEnd={i === index ? () => go(index + 1) : undefined}
                sx={{
                  position: 'absolute',
                  inset: 0,
                  bgcolor: '#fff',
                  transformOrigin: 'left',
                  transform: i < index ? 'scaleX(1)' : 'scaleX(0)',
                  ...(i === index && {
                    animation: `${grow} ${SLIDE_MS}ms linear forwards`,
                    animationPlayState: playing ? 'running' : 'paused',
                  }),
                }}
              />
            </Box>
          </ButtonBase>
        ))}
      </Box>

      {/* Todas las leyendas ocupan la misma celda: la tarjeta tiene siempre la altura de la más larga. */}
      <Box sx={{ display: 'grid', mt: 1.25 }}>
        {TOUR.map((slide, i) => {
          const active = i === index;
          return (
            <Box
              key={slide.id}
              role="group"
              aria-roledescription="diapositiva"
              aria-label={`${i + 1} de ${count}`}
              aria-hidden={!active}
              sx={{
                gridArea: '1 / 1',
                opacity: active ? 1 : 0,
                visibility: active ? 'visible' : 'hidden',
                transition: reduced ? 'none' : `opacity ${FADE_MS / 2}ms ease, visibility 0s linear ${active ? 0 : FADE_MS / 2}ms`,
                ...(active && !reduced && { animation: `${fade} 500ms ease` }),
              }}
            >
              <Typography variant="overline" component="p" sx={{ m: 0, color: brand.lavender, lineHeight: 1.5 }}>
                {slide.tag}
              </Typography>
              <Typography variant="h6" component="p" sx={{ color: '#fff', mt: 0.25, lineHeight: 1.25 }}>
                {slide.title}
              </Typography>
              <Typography variant="body2" sx={{ color: alpha('#fff', 0.88), mt: 0.75 }}>
                {slide.text}
              </Typography>
            </Box>
          );
        })}
      </Box>

      {/* Anuncia la parada a lectores de pantalla (solo cuando el tour no avanza solo). */}
      <Box sx={srOnly} aria-live={playing ? 'off' : 'polite'} aria-atomic="true">
        {`${current.tag}: ${current.title}. ${current.text}`}
      </Box>

      {/* Controles */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 1.75 }}>
        <Typography variant="caption" sx={{ color: alpha('#fff', 0.82), fontWeight: 600, letterSpacing: '0.04em' }}>
          MINI TOUR · {index + 1} DE {count}
        </Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          {[
            { label: 'Parada anterior', icon: <ChevronLeftRounded />, onClick: () => go(index - 1) },
            {
              label: wantsPlay ? 'Pausar el tour' : 'Reanudar el tour',
              icon: wantsPlay ? <PauseRounded /> : <PlayArrowRounded />,
              onClick: tour.toggle,
            },
            { label: 'Parada siguiente', icon: <ChevronRightRounded />, onClick: () => go(index + 1) },
          ].map(({ label, icon, onClick }) => (
            <IconButton
              key={label}
              aria-label={label}
              onClick={onClick}
              sx={{
                width: 40,
                height: 40,
                color: '#fff',
                border: `1px solid ${alpha('#fff', 0.32)}`,
                '&:hover': { bgcolor: alpha('#fff', 0.12), borderColor: '#fff' },
              }}
            >
              {icon}
            </IconButton>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
