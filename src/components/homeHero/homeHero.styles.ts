import { alpha, type SxProps, type Theme } from '@mui/material/styles'

type HeroMetricAccent = 'primary' | 'secondary'

/**
 * Estilos del hero de Home (identidad, métricas y bloque informativo).
 */
export const homeHeroStyles = {
  layout: {
    mainGridSpacing: { xs: 2.2, md: 3 } as const,
    brandRowDirection: 'row' as const,
    brandRowSpacing: 1.4,
    brandRowAlignItems: 'center' as const,
    rightColumnSpacing: 1.4,
    statsGridSpacing: 1.2,
  },
  container: ((theme) => ({
    width: '100%',
    py: { xs: 2.5, md: 3.5 },
    borderBottom: '1px solid',
    borderColor: alpha(theme.palette.primary.main, 0.18),
    position: 'relative',
    overflow: 'hidden',
    background: `linear-gradient(180deg, ${alpha(theme.palette.background.default, 0.99)} 0%, ${alpha(theme.palette.background.default, 0.92)} 44%, ${alpha(theme.palette.common.black, 0.6)} 100%)`,
    '&::before': {
      content: '""',
      position: 'absolute',
      inset: 0,
      background: `linear-gradient(180deg, transparent 0%, ${alpha(theme.palette.primary.main, 0.1)} 56%, ${alpha(theme.palette.primary.main, 0.2)} 100%)`,
      pointerEvents: 'none',
    },
  })) as SxProps<Theme>,
  grid: {
    position: 'relative',
    zIndex: 1,
  } as SxProps<Theme>,
  leftColumn: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'flex-start',
  } as SxProps<Theme>,
  chip: ((theme) => ({
    display: 'inline-flex',
    alignItems: 'center',
    px: 1.1,
    py: 0.5,
    borderRadius: 999,
    border: '1px solid',
    borderColor: alpha(theme.palette.primary.main, 0.35),
    bgcolor: alpha(theme.palette.primary.main, 0.12),
    color: 'primary.main',
    fontSize: 12,
    fontWeight: 700,
    letterSpacing: 0.3,
    mb: 1.8,
  })) as SxProps<Theme>,
  brandRow: {
    mb: 1,
  } as SxProps<Theme>,
  logoWrap: ((theme) => ({
    width: { xs: 42, md: 48 },
    height: { xs: 42, md: 48 },
    borderRadius: '50%',
    border: '1px solid',
    borderColor: alpha(theme.palette.primary.main, 0.42),
    background: alpha(theme.palette.background.default, 0.62),
    display: 'grid',
    placeItems: 'center',
    position: 'relative',
    overflow: 'hidden',
    boxShadow: `0 0 10px ${alpha(theme.palette.primary.main, 0.12)}`,
    '&::before': {
      content: '""',
      position: 'absolute',
      inset: 0,
      background: `radial-gradient(60px 30px at 18% 18%, ${alpha(theme.palette.primary.light, 0.16)}, transparent 75%)`,
    },
  })) as SxProps<Theme>,
  logoIcon: {
    position: 'relative',
    zIndex: 1,
    width: { xs: 23, md: 26 },
    height: { xs: 23, md: 26 },
    display: 'block',
    color: 'primary.light',
  } as SxProps<Theme>,
  title: {
    fontSize: { xs: '2.1rem', md: '3.1rem' },
    fontWeight: 800,
    lineHeight: 1.02,
    letterSpacing: -0.8,
    color: 'common.white',
  } as SxProps<Theme>,
  subtitle: {
    mb: 1,
    fontWeight: 800,
    maxWidth: 700,
    lineHeight: 1.15,
    color: 'primary.main',
  } as SxProps<Theme>,
  description: {
    maxWidth: 700,
    color: 'common.white',
    fontSize: { xs: '0.98rem', md: '0.99rem' },
  } as SxProps<Theme>,
  rightColumn: {
    height: '100%',
    justifyContent: 'center',
  } as SxProps<Theme>,
  rightTitle: {
    fontWeight: 800,
    letterSpacing: 0.2,
    color: 'primary.main',
    fontSize: { xs: '1.2rem', md: '1.35rem' },
  } as SxProps<Theme>,
  metricCard: (accent: HeroMetricAccent): SxProps<Theme> => ((theme) => ({
    p: 1.4,
    borderRadius: 2,
    border: '1px solid',
    borderColor: alpha(theme.palette[accent].main, 0.32),
    bgcolor: alpha(theme.palette.background.default, 0.62),
    position: 'relative',
    overflow: 'hidden',
    backgroundImage: `linear-gradient(90deg, ${alpha(theme.palette[accent].main, 0.08)} 0%, ${alpha(theme.palette.background.default, 0.88)} 56%, ${alpha(theme.palette.background.default, 0.96)} 100%)`,
    '&::before': {
      content: '""',
      position: 'absolute',
      inset: 0,
      pointerEvents: 'none',
      background: `radial-gradient(200px 100px at -10% 50%, ${alpha(theme.palette[accent].main, 0.1)}, transparent 78%)`,
    },
  })) as SxProps<Theme>,
  metricValue: {
    position: 'relative',
    zIndex: 1,
    fontWeight: 800,
    lineHeight: 1,
    mb: 0.25,
    fontSize: { xs: '2.2rem', md: '2.5rem' },
    color: 'primary.light',
  } as SxProps<Theme>,
  metricLabel: {
    position: 'relative',
    zIndex: 1,
    color: 'common.white',
  } as SxProps<Theme>,
  rightDescriptionWrap: {
    pt: 0.5,
  } as SxProps<Theme>,
  rightDescription: {
    color: 'common.white',
  } as SxProps<Theme>,
}
