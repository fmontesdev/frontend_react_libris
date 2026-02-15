import {
  FormControl,
  MenuItem,
  Select,
  Stack,
  Typography,
} from '@mui/material'
import type { PaginationHeaderProps } from '..'
import { paginationHeaderStyles } from './PaginationHeader.styles'

/**
 * Cabecera de paginación con resumen de resultados y selector de tamaño de página.
 */
export const PaginationHeader = ({
  shownCount,
  totalCount,
  page,
  totalPages,
  pageSize,
  pageSizeOptions,
  onPageSizeChange,
}: PaginationHeaderProps) => {
  /** Conteo mostrado acumulado en la página actual. */
  const displayedCount = page * shownCount

  return (
    <Stack
      direction={paginationHeaderStyles.headerRow.direction}
      spacing={paginationHeaderStyles.headerRow.spacing}
      justifyContent={paginationHeaderStyles.headerRow.justifyContent}
      alignItems={paginationHeaderStyles.headerRow.alignItems}
    >
      <Typography variant="body2" sx={paginationHeaderStyles.summaryText}>
        Mostrando {displayedCount} de {totalCount} libros cargados
      </Typography>

      <Stack
        direction={paginationHeaderStyles.controlsRow.direction}
        spacing={paginationHeaderStyles.controlsRow.spacing}
        alignItems={paginationHeaderStyles.controlsRow.alignItems}
      >
        <Typography variant="body2" sx={paginationHeaderStyles.pageText}>
          Página {page} de {totalPages}
        </Typography>

        <FormControl size="small" sx={paginationHeaderStyles.pageSizeControl}>
          <Select
            value={pageSize}
            sx={paginationHeaderStyles.pageSizeSelect}
            MenuProps={{
              disableScrollLock: true,
              PaperProps: {
                sx: paginationHeaderStyles.pageSizeMenuPaper,
              },
            }}
            onChange={(event) => onPageSizeChange(Number(event.target.value))}
          >
            {pageSizeOptions.map((option) => (
              <MenuItem key={option} value={option}>
                {option}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Stack>
    </Stack>
  )
}
