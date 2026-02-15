import type { SxProps, Theme } from '@mui/material/styles'

/** Estilos del pie de paginación. */
export const paginationFooterStyles = {
  footerRow: {
    alignItems: 'center',
    pt: 1,
  } as SxProps<Theme>,
  pagination: {
    '& .MuiPaginationItem-root.Mui-selected, & .MuiPaginationItem-root.Mui-selected:hover, & .MuiPaginationItem-root.Mui-selected.Mui-focusVisible': {
      backgroundColor: 'primary.main',
      color: 'background.default',
    },
  } as SxProps<Theme>,
}
