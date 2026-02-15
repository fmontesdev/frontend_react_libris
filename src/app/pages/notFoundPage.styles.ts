import { alpha, type SxProps, type Theme } from '@mui/material/styles'

/** Estilos de la página 404 (fallback de rutas no encontradas). */
export const notFoundPageStyles = {
  root: ((theme) => ({
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    backgroundColor: 'background.default',
    backgroundImage: `linear-gradient(180deg, ${alpha(theme.palette.background.default, 0.98)} 0%, ${alpha(theme.palette.background.default, 0.92)} 48%, ${alpha(theme.palette.common.black, 0.45)} 100%)`,
  })) as SxProps<Theme>,
  container: {
    py: { xs: 5, md: 8 },
  } as SxProps<Theme>,
  panel: ((theme) => ({
    position: 'relative',
    overflow: 'hidden',
    px: { xs: 3, md: 5 },
    py: { xs: 4, md: 5 },
    borderRadius: 3,
    border: '1px solid',
    borderColor: alpha(theme.palette.primary.main, 0.24),
    backgroundColor: alpha(theme.palette.background.default, 0.72),
    backgroundImage: `linear-gradient(0deg, ${alpha(theme.palette.background.default, 0.99)} 0%, ${alpha(theme.palette.background.default, 0.92)} 44%, ${alpha(theme.palette.common.black, 0.6)} 100%)`,
    backdropFilter: 'blur(4px) saturate(115%)',
    WebkitBackdropFilter: 'blur(4px) saturate(115%)',
    boxShadow: `0 10px 30px ${alpha(theme.palette.common.black, 0.22)}`,
    '&::before': {
      content: '""',
      position: 'absolute',
      inset: 0,
      background: `linear-gradient(0deg, transparent 0%, ${alpha(theme.palette.primary.main, 0.1)} 56%, ${alpha(theme.palette.primary.main, 0.2)} 100%)`,
      pointerEvents: 'none',
    },
  })) as SxProps<Theme>,
  codeText: {
    color: 'primary.main',
    fontWeight: 800,
    letterSpacing: 0.8,
    fontSize: { xs: '1.1rem', md: '1.35rem' },
  } as SxProps<Theme>,
  title: {
    fontWeight: 700,
  } as SxProps<Theme>,
  description: {
    maxWidth: 520,
  } as SxProps<Theme>,
  actions: {
    pt: 1,
  } as SxProps<Theme>,
  homeButton: {
    textTransform: 'none',
    borderRadius: 999,
  } as SxProps<Theme>,
}
