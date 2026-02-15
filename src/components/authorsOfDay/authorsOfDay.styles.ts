import type { SxProps, Theme } from '@mui/material/styles'

/** Coordenadas base del layout pseudo-aleatorio del muro de autores. */
const AUTHOR_POSITIONS = [
  { top: 0, left: 10 },
  { top: 15, left: 55 },
  { top: 30, left: 28 },
  { top: 45, left: 68 },
  { top: 60, left: 18 },
  { top: 75, left: 48 },
  { top: 90, left: 75 },
  { top: 105, left: 12 },
  { top: 120, left: 60 },
  { top: 135, left: 35 },
  { top: 150, left: 80 },
  { top: 165, left: 22 },
  { top: 180, left: 65 },
  { top: 195, left: 8 },
  { top: 210, left: 52 },
  { top: 225, left: 78 },
  { top: 240, left: 30 },
  { top: 255, left: 62 },
  { top: 270, left: 15 },
  { top: 285, left: 45 },
  { top: 300, left: 72 },
  { top: 315, left: 20 },
  { top: 330, left: 58 },
  { top: 345, left: 33 },
  { top: 360, left: 82 },
  { top: 375, left: 10 },
  { top: 390, left: 50 },
  { top: 405, left: 68 },
  { top: 420, left: 25 },
  { top: 435, left: 58 },
  { top: 450, left: 40 },
  { top: 465, left: 76 },
  { top: 480, left: 18 },
  { top: 495, left: 55 },
  { top: 510, left: 32 },
  { top: 525, left: 70 },
  { top: 540, left: 12 },
  { top: 555, left: 48 },
  { top: 570, left: 80 },
  { top: 585, left: 28 },
  { top: 600, left: 62 },
  { top: 615, left: 8 },
  { top: 630, left: 45 },
  { top: 645, left: 74 },
  { top: 660, left: 22 },
  { top: 675, left: 56 },
  { top: 690, left: 38 },
  { top: 705, left: 66 },
] as const

const AUTHOR_FONT_SIZES = ['1.8rem', '1.2rem', '1.5rem', '1.1rem', '1.35rem', '1.15rem'] as const
const AUTHOR_FONT_WEIGHTS = [700, 600, 800, 500, 750, 650] as const
const AUTHOR_TEXT_COLORS = ['primary.light', 'primary.main', 'secondary.main', 'text.primary', 'text.secondary'] as const

/**
 * Calcula posición estable para un índice de autor.
 *
 * Si el número de autores supera la rejilla base, crea nuevas "capas" verticales.
 */
const getAuthorPosition = (index: number) => {
  const basePosition = AUTHOR_POSITIONS[index % AUTHOR_POSITIONS.length]
  const extraTop = Math.floor(index / AUTHOR_POSITIONS.length) * 730

  return {
    top: basePosition.top + extraTop,
    left: basePosition.left,
  }
}

/** Altura mínima de pared requerida según cantidad de autores. */
const getAuthorWallMinHeight = (count?: number) => {
  if (!count) return 500
  return Math.max(500, Math.ceil(count / AUTHOR_POSITIONS.length) * 730 + 100)
}

/**
 * Estilos del bloque “Autores del día” con animaciones de aparición.
 */
export const authorsOfDayStyles = {
  sectionContainer: {
    height: { md: '100%' },
    overflow: { md: 'hidden' },
  } as SxProps<Theme>,
  title: {
    fontWeight: 700,
    letterSpacing: 0.1,
    color: 'text.primary',
    position: 'relative',
    display: 'inline-block',
    width: 'fit-content',
    pb: 0.7,
    '&::after': {
      content: '""',
      position: 'absolute',
      left: 0,
      bottom: 0,
      width: '100%',
      height: '2px',
      borderRadius: 999,
      bgcolor: 'primary.main',
      opacity: 0.9,
    },
  } as SxProps<Theme>,
  getPosition: (index: number) => getAuthorPosition(index),
  wall: (count?: number): SxProps<Theme> => ({
    position: 'relative',
    minHeight: getAuthorWallMinHeight(count),
    overflow: 'hidden',
    opacity: 0,
    animation: 'authors-wall-fade-in 260ms ease-out forwards',
    '@keyframes authors-wall-fade-in': {
      from: { opacity: 0 },
      to: { opacity: 1 },
    },
    '@media (prefers-reduced-motion: reduce)': {
      animation: 'none',
      opacity: 1,
    },
  }),
  item: (top: number, left: number, index: number): SxProps<Theme> => {
    const rotation = ((index * 7) % 3) - 1
    const baseTransform = `translateX(-50%) rotate(${rotation}deg)`
    const fromTransform = `translateX(-50%) translateY(8px) rotate(${rotation}deg)`

    return {
      position: 'absolute',
      top: `${top}px`,
      left: `${left}%`,
      transform: baseTransform,
      zIndex: 1 + (index % 5),
      maxWidth: '90%',
      opacity: 0,
      animation: 'authors-item-fade-in 340ms ease-out forwards',
      animationDelay: `${Math.min(index * 18, 260)}ms`,
      '@keyframes authors-item-fade-in': {
        from: {
          opacity: 0,
          transform: fromTransform,
        },
        to: {
          opacity: 1,
          transform: baseTransform,
        },
      },
      '@media (prefers-reduced-motion: reduce)': {
        animation: 'none',
        opacity: 1,
      },
    }
  },
  button: {
    px: 0.5,
    py: 0.5,
    transform: 'scale(1)',
    transition: 'transform 0.18s ease',
    '&:hover, &:focus-visible': {
      transform: 'scale(1.05)',
    },
    '&:hover .author-text': {
      color: 'primary.light',
      textShadow: '0 0 10px rgba(51, 153, 255, 0.3)',
    },
    '@media (prefers-reduced-motion: reduce)': {
      transition: 'none',
      '&:hover, &:focus-visible': {
        transform: 'scale(1)',
      },
    },
  } as SxProps<Theme>,
  text: (index: number): SxProps<Theme> => ({
    fontSize: AUTHOR_FONT_SIZES[index % AUTHOR_FONT_SIZES.length],
    fontWeight: AUTHOR_FONT_WEIGHTS[index % AUTHOR_FONT_WEIGHTS.length],
    color: AUTHOR_TEXT_COLORS[index % AUTHOR_TEXT_COLORS.length],
    lineHeight: 1.2,
    letterSpacing: -0.2,
    whiteSpace: 'nowrap',
    transition: 'color 0.2s ease, text-shadow 0.2s ease',
  }),
}
