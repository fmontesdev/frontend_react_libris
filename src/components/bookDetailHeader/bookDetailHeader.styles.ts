import { alpha, type SxProps, type Theme } from '@mui/material/styles'

/**
 * Estilo base compartido para botones de acción del header de detalle.
 */
const headerActionButton = (theme: Theme, paddingY: number) => ({
  alignSelf: 'flex-start',
  display: 'inline-flex',
  alignItems: 'center',
  px: 1.1,
  py: paddingY,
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
})

/** Estilos del header fijo de detalle de libro. */
export const bookDetailHeaderStyles = {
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
  homeButton: ((theme) => ({
    ...headerActionButton(theme, 0.42),
  })) as SxProps<Theme>,
  backButton: ((theme) => ({
    ...headerActionButton(theme, 0.35),
  })) as SxProps<Theme>,
  spacer: {
    height: 47,
  } as SxProps<Theme>,
}
