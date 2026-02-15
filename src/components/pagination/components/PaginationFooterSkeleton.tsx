import { Skeleton, Stack } from '@mui/material'
import { paginationFooterStyles } from './PaginationFooter.styles'

/** Placeholder del pie de paginación mientras se cargan datos. */
export const PaginationFooterSkeleton = () => {
  return (
    <Stack sx={paginationFooterStyles.footerRow}>
      <Skeleton variant="rounded" animation="wave" width={220} height={34} />
    </Stack>
  )
}
