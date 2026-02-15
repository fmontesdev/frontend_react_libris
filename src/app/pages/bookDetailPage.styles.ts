import type { SxProps, Theme } from '@mui/material/styles'

/** Estilos de layout para la página de detalle de libro. */
export const bookDetailPageStyles = {
  contentSpacing: 2,
  similarSectionSpacing: 2.8,
  container: {
    py: 4,
  } as SxProps<Theme>,
  similarSection: {
    pt: 1,
  } as SxProps<Theme>,
  similarTitle: {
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
  similarEmptyState: {
    color: 'text.secondary',
  } as SxProps<Theme>,
}
