import type { SxProps, Theme } from '@mui/material/styles'

/**
 * Estilos de la cabecera de paginación y selector de page size.
 */
export const paginationHeaderStyles = {
  headerRow: {
    direction: { xs: 'column', sm: 'row' } as const,
    spacing: 1,
    justifyContent: 'space-between',
    alignItems: { xs: 'flex-start', sm: 'center' } as const,
  },
  summaryText: {
    color: 'text.secondary',
  } as SxProps<Theme>,
  controlsRow: {
    direction: 'row' as const,
    spacing: 1.5,
    alignItems: 'center' as const,
  },
  pageText: {
    color: 'text.secondary',
  } as SxProps<Theme>,
  pageSizeControl: {
    minWidth: 70,
  } as SxProps<Theme>,
  pageSizeSelect: {
    borderRadius: 30,
    '& .MuiOutlinedInput-notchedOutline': {
      borderRadius: 30,
    },
    '& .MuiSelect-select': {
      color: 'primary.main',
      fontWeight: 700,
    },
  } as SxProps<Theme>,
  pageSizeMenuPaper: {
    '& .MuiList-root': {
      paddingTop: 0,
      paddingBottom: 0,
    },
    '& .MuiMenuItem-root': {
      marginTop: 0,
      marginBottom: 0,
      borderRadius: 0,
    },
    '& .MuiMenuItem-root.Mui-selected': {
      backgroundColor: 'primary.main',
      color: 'background.default',
      borderRadius: 0,
    },
    '& .MuiMenuItem-root.Mui-selected:hover': {
      backgroundColor: 'primary.main',
    },
  } as SxProps<Theme>,
}
