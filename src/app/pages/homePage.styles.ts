import type { SxProps, Theme } from '@mui/material/styles'

/** Estilos de layout de la Home (grid principal y sidebar de autores). */
export const homePageStyles = {
  container: {
    pt: 3,
    pb: 4,
  } as SxProps<Theme>,
  genresGridSize: { xs: 12, md: 8 } as const,
  authorsGridSize: { xs: 12, md: 4 } as const,
  mainGridColumnSpacing: { xs: 3, md: 4 } as const,
  mainGridRowSpacing: 3,
  sidebarGrid: {
    position: { xs: 'static', md: 'sticky' },
    top: { md: 24 },
    alignSelf: { md: 'flex-start' },
    height: { md: 'calc(100vh - 56px)' },
    minHeight: { md: 0 },
  } as SxProps<Theme>,
  authorsStateStackSpacing: 2,
  authorsLoadingStack: {
    direction: 'row' as const,
    alignItems: 'center' as const,
    spacing: 1,
  },
  authorsLoadingIndicatorSize: 20,
}
