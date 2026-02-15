import { Alert, Container, Stack } from '@mui/material'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BookList, BookListSkeleton } from '../../components/bookList'
import { BookListHeader } from '../../components/bookListHeader/BookListHeader'
import {
  PaginationFooter,
  PaginationFooterSkeleton,
  PaginationHeader,
  PaginationHeaderSkeleton,
} from '../../components/pagination'
import { useBookListSearchFilters } from '../../hooks/useBookListSearchFilters'
import { useSearchBooks } from '../../hooks/queries/useSearchBooks'
import { parseChipsToSearchParams } from '../../services/searchParams/searchParamsParser'
import { toErrorMessage } from '../../services/httpError'
import { bookListPageStyles } from './bookListPage.styles'

/**
 * Página de listado de libros con filtros por chips y paginación.
 *
 * Flujo principal:
 * - Fuente de verdad de filtros/página en URL (hook dedicado).
 * - Conversión chips -> parámetros de API.
 * - Consulta paginada y render de estados (loading, error, vacío, éxito).
 */
export const BookListPage = () => {
  const navigate = useNavigate()
  const [searchInput, setSearchInput] = useState('')
  const {
    filters,
    page,
    pageSize,
    pageSizeOptions,
    handleFiltersChange,
    handlePageChange,
    handlePageSizeChange,
    clearFilters,
  } = useBookListSearchFilters()

  /** Limpia input y filtros URL, reiniciando estado de búsqueda. */
  const handleClearFilters = () => {
    setSearchInput('')
    clearFilters()
  }

  const apiSearchParams = parseChipsToSearchParams(filters)
  const pagination = {
    number: pageSize,
    offset: (page - 1) * pageSize,
  }
  const booksQuery = useSearchBooks({ params: apiSearchParams, pagination })

  // Datos para render/paginación
  const totalCount = booksQuery.data?.available ?? 0
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize))
  const currentPageBooks = booksQuery.data?.books?.flat() ?? []

  /**
   * Garantiza consistencia de paginación cuando cambian filtros/resultados:
   * si la página actual queda fuera de rango, navega a la última válida.
   */
  useEffect(() => {
    if (!booksQuery.data) {
      return
    }

    if (page > totalPages) {
      handlePageChange(totalPages)
    }
  }, [booksQuery.data, page, totalPages, handlePageChange])

  return (
    <>
      {/* Header */}
      <BookListHeader
        searchInput={searchInput}
        chips={filters}
        onSearchInputChange={setSearchInput}
        onChipsChange={handleFiltersChange}
        onClearFilters={handleClearFilters}
        onBackHome={() => navigate('/')}
      />

      <Container maxWidth="xl" sx={bookListPageStyles.container}>
        <Stack spacing={bookListPageStyles.contentStackSpacing}>

          {booksQuery.isLoading && <PaginationHeaderSkeleton />}

          {booksQuery.isLoading && <BookListSkeleton itemCount={pageSize} />}

          {booksQuery.isLoading && <PaginationFooterSkeleton />}

          {booksQuery.isError && booksQuery.error && (
            <Alert severity="error">{toErrorMessage(booksQuery.error)}</Alert>
          )}

          {/* Pagination Header */}
          {!booksQuery.isLoading && !booksQuery.isError && (
            <PaginationHeader
              shownCount={currentPageBooks.length}
              totalCount={totalCount}
              page={page}
              totalPages={totalPages}
              pageSize={pageSize}
              pageSizeOptions={pageSizeOptions}
              onPageSizeChange={handlePageSizeChange}
            />
          )}

          {/* Lista de libros con cards */}
          {!booksQuery.isLoading && !booksQuery.isError && (
            <BookList books={currentPageBooks} onBookClick={(bookId) => navigate(`/book/${bookId}`)} />
          )}

          {!booksQuery.isLoading && !booksQuery.isError && currentPageBooks.length === 0 && (
            <Alert severity="info">No hay libros para los filtros seleccionados.</Alert>
          )}

          {/* Pagination Footer */}
          {!booksQuery.isLoading && !booksQuery.isError && (
            <PaginationFooter
              page={page}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          )}
        </Stack>
      </Container>
    </>
  )
}
