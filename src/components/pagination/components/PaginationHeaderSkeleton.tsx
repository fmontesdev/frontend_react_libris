import { Skeleton, Stack } from '@mui/material'
import { paginationHeaderStyles } from './PaginationHeader.styles'

/** Placeholder de la cabecera de paginación durante carga. */
export const PaginationHeaderSkeleton = () => {
  return (
    <Stack
      direction={paginationHeaderStyles.headerRow.direction}
      spacing={paginationHeaderStyles.headerRow.spacing}
      justifyContent={paginationHeaderStyles.headerRow.justifyContent}
      alignItems={paginationHeaderStyles.headerRow.alignItems}
    >
      <Skeleton variant="text" animation="wave" width={260} height={24} />

      <Stack
        direction={paginationHeaderStyles.controlsRow.direction}
        spacing={paginationHeaderStyles.controlsRow.spacing}
        alignItems={paginationHeaderStyles.controlsRow.alignItems}
      >
        <Skeleton variant="text" animation="wave" width={120} height={24} />
        <Skeleton variant="rounded" animation="wave" width={76} height={36} />
      </Stack>
    </Stack>
  )
}
