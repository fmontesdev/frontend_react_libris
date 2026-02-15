/** Props compartidas entre cabecera y pie de paginación. */
export interface PaginationCommonProps {
  page: number
  totalPages: number
}

/** Props de `PaginationHeader`. */
export interface PaginationHeaderProps extends PaginationCommonProps {
  shownCount: number
  totalCount: number
  pageSize: number
  pageSizeOptions: number[]
  onPageSizeChange: (pageSize: number) => void
}

/** Props de `PaginationFooter`. */
export interface PaginationFooterProps extends PaginationCommonProps {
  onPageChange: (page: number) => void
}

export { PaginationHeader } from './components/PaginationHeader'
export { PaginationFooter } from './components/PaginationFooter'
export { PaginationHeaderSkeleton } from './components/PaginationHeaderSkeleton'
export { PaginationFooterSkeleton } from './components/PaginationFooterSkeleton'
