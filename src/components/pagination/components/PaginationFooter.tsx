import { Pagination, Stack } from '@mui/material'
import type { PaginationFooterProps } from '..'
import { paginationFooterStyles } from './PaginationFooter.styles'

/**
 * Pie de paginación navegable.
 *
 * No renderiza si solo existe una página.
 */
export const PaginationFooter = ({
  page,
  totalPages,
  onPageChange,
}: PaginationFooterProps) => {
  if (totalPages <= 1) {
    return null
  }

  return (
    <Stack sx={paginationFooterStyles.footerRow}>
      <Pagination
        page={page}
        count={totalPages}
        onChange={(_, newPage) => onPageChange(newPage)}
        color="primary"
        shape="circular"
        sx={paginationFooterStyles.pagination}
      />
    </Stack>
  )
}
