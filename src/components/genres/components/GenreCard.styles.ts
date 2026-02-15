import { alpha, type SxProps, type Theme } from '@mui/material/styles'

/**
 * Estilos de `GenreCard` con énfasis en portada y banda inferior de título.
 */
export const genreCardStyles = {
  card: ((theme) => ({
    width: '100%',
    aspectRatio: '1 / 1',
    borderRadius: 2.25,
    position: 'relative',
    transformOrigin: 'center',
    overflow: 'hidden',
    borderColor: 'divider',
    bgcolor: 'background.paper',
    transition: 'transform 0.28s ease, border-color 0.28s ease, box-shadow 0.28s ease',
    '&:hover, &:focus-within': {
      transform: 'scale(1.01)',
      borderColor: 'primary.main',
      boxShadow: `0 10px 24px ${alpha(theme.palette.primary.main, 0.22)}`,
      '& .genre-image': {
        transform: 'scale(1.05)',
        filter: 'saturate(1.08) contrast(1.04)',
      },
      '& .genre-overlay': {
        opacity: 1,
      },
      '& .genre-label-band': {
        bgcolor: alpha(theme.palette.primary.main, 0.36),
        borderColor: alpha(theme.palette.primary.main, 0.52),
      },
    },
    '@media (prefers-reduced-motion: reduce)': {
      transition: 'none',
      '& .genre-image, & .genre-overlay, & .genre-label-band': {
        transition: 'none',
      },
    },
  })) as SxProps<Theme>,
  cardButton: {
    width: '100%',
    height: '100%',
    textAlign: 'left',
    display: 'block',
    position: 'relative',
    '&:focus-visible': {
      outline: '2px solid',
      outlineColor: 'primary.main',
      outlineOffset: -2,
    },
  } as SxProps<Theme>,
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
    transform: 'scale(1)',
    transition: 'transform 0.4s ease, filter 0.4s ease',
  } as SxProps<Theme>,
  overlay: ((theme) => ({
    position: 'absolute',
    inset: 0,
    background: `linear-gradient(180deg, transparent 42%, ${alpha(theme.palette.primary.main, 0.2)} 100%)`,
    opacity: 0.72,
    transition: 'opacity 0.35s ease',
    pointerEvents: 'none',
    zIndex: 1,
  })) as SxProps<Theme>,
  labelBand: ((theme) => ({
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 40,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    bgcolor: alpha(theme.palette.primary.main, 0.25),
    borderTop: '1px solid',
    borderColor: alpha(theme.palette.primary.main, 0.35),
    px: 1,
    zIndex: 3,
    transition: 'transform 0.25s ease, background-color 0.25s ease, border-color 0.25s ease',
  })) as SxProps<Theme>,
  labelText: {
    fontSize: '1.2rem',
    fontWeight: 700,
    lineHeight: 1.1,
    color: 'common.white',
    textAlign: 'center',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    width: '100%',
  } as SxProps<Theme>,
}
