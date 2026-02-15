import { alpha, type SxProps, type Theme } from '@mui/material/styles'

/**
 * Estilos de cabecera fija para la página de listado.
 *
 * Define:
 * - Top bar de navegación.
 * - Área de contenido con degradado e iluminación.
 * - Espaciador inferior para compensar posición `fixed`.
 */
export const bookListHeaderStyles = {
  root: ((theme) => ({
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: theme.zIndex.appBar,
  })) as SxProps<Theme>,
  topBar: ((theme) => ({
    bgcolor: 'info.dark',
    backgroundImage: `linear-gradient(90deg, ${alpha(theme.palette.common.black, 0.42)} 0%, ${alpha(theme.palette.info.dark, 0.99)} 42%, ${alpha(theme.palette.info.main, 0.35)} 100%)`,
  })) as SxProps<Theme>,
  topBarContainer: {
    py: 1,
  } as SxProps<Theme>,
  backButton: ((theme) => ({
    alignSelf: 'flex-start',
    display: 'inline-flex',
    alignItems: 'center',
    px: 1.1,
    py: 0.35,
    borderRadius: 999,
    border: '1px solid',
    borderColor: alpha(theme.palette.primary.light, 0.42),
    bgcolor: alpha(theme.palette.info.main, 0.6),
    color: 'common.white',
    boxShadow: `0 0 0 1px ${alpha(theme.palette.primary.light, 0.14)} inset, 0 0 10px ${alpha(theme.palette.info.main, 0.18)}`,
    fontSize: 12,
    fontWeight: 700,
    letterSpacing: 0.3,
    textTransform: 'none',
    '&:hover': {
      bgcolor: alpha(theme.palette.info.main, 0.82),
      borderColor: alpha(theme.palette.primary.light, 0.58),
      boxShadow: `0 0 0 1px ${alpha(theme.palette.primary.light, 0.2)} inset, 0 0 14px ${alpha(theme.palette.info.main, 0.24)}`,
    },
  })) as SxProps<Theme>,
  homeButton: ((theme) => ({
    alignSelf: 'flex-start',
    display: 'inline-flex',
    alignItems: 'center',
    px: 1.1,
    py: 0.42,
    borderRadius: 999,
    border: '1px solid',
    borderColor: alpha(theme.palette.primary.light, 0.42),
    bgcolor: alpha(theme.palette.info.main, 0.6),
    color: 'common.white',
    boxShadow: `0 0 0 1px ${alpha(theme.palette.primary.light, 0.14)} inset, 0 0 10px ${alpha(theme.palette.info.main, 0.18)}`,
    fontSize: 12,
    fontWeight: 700,
    letterSpacing: 0.3,
    textTransform: 'none',
    '&:hover': {
      bgcolor: alpha(theme.palette.info.main, 0.82),
      borderColor: alpha(theme.palette.primary.light, 0.58),
      boxShadow: `0 0 0 1px ${alpha(theme.palette.primary.light, 0.2)} inset, 0 0 14px ${alpha(theme.palette.info.main, 0.24)}`,
    },
  })) as SxProps<Theme>,
  content: ((theme) => ({
    width: '100%',
    py: { xs: 1.7, md: 2.5 },
    borderBottom: '1px solid',
    borderColor: alpha(theme.palette.primary.main, 0.18),
    position: 'relative',
    overflow: 'hidden',
    bgcolor: 'background.default',
    backgroundImage: `linear-gradient(180deg, ${alpha(theme.palette.background.default, 0.99)} 0%, ${alpha(theme.palette.background.default, 0.92)} 44%, ${alpha(theme.palette.common.black, 0.6)} 100%)`,
    '&::before': {
      content: '""',
      position: 'absolute',
      inset: 0,
      background: `linear-gradient(180deg, transparent 0%, ${alpha(theme.palette.primary.main, 0.1)} 56%, ${alpha(theme.palette.primary.main, 0.2)} 100%)`,
      pointerEvents: 'none',
    },
  })) as SxProps<Theme>,
  contentStack: {
    position: 'relative',
    zIndex: 1,
    spacing: 1.5,
  },
  titleRow: {
    direction: { xs: 'column', md: 'row' } as const,
    spacing: { xs: 0.5, md: 2 },
    justifyContent: 'space-between',
    alignItems: { xs: 'flex-start', md: 'flex-end' } as const,
  },
  highlightedLabel: {
    color: 'primary.main',
  } as SxProps<Theme>,
  description: {
    maxWidth: { xs: '100%', md: 460 },
    textAlign: { xs: 'left', md: 'right' },
    pb: 0.3,
  } as SxProps<Theme>,
  spacer: {
    height: { xs: 212, md: 186 },
  } as SxProps<Theme>,
}
