import { type SxProps, type Theme } from '@mui/material/styles'

/**
 * Estilos de la sección de géneros (título sticky + grid infinito).
 */
export const genresSectionStyles = {
  layout: {
    stackSpacing: 2.5,
    gridSpacing: 2,
  },
  stickyTitleContainer: ((theme) => ({
    position: 'sticky',
    top: 24,
    zIndex: theme.zIndex.appBar,
    width: '100%',
    bgcolor: 'background.default',
    isolation: 'isolate',
    '&::before': {
      content: '""',
      position: 'absolute',
      left: -16,
      right: -16,
      top: -24,
      height: 24,
      bgcolor: 'background.default',
      pointerEvents: 'none',
      zIndex: -1,
    },
    '&::after': {
      content: '""',
      position: 'absolute',
      left: -16,
      right: -16,
      top: 0,
      bottom: 0,
      bgcolor: 'background.default',
      pointerEvents: 'none',
      zIndex: -1,
    },
  })) as SxProps<Theme>,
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
  infiniteScroll: {
    overflow: 'visible',
  },
}
