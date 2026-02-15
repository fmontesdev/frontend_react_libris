import { Alert, Container, Stack, Typography } from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'
import { BookDetailHeader } from '../../components/bookDetailHeader/BookDetailHeader'
import { BookDetailInfo } from '../../components/bookDetailInfo/BookDetailInfo'
import { BookDetailInfoSkeleton } from '../../components/bookDetailInfo/BookDetailInfoSkeleton'
import { SimilarRecommendations, SimilarRecommendationsSkeleton } from '../../components/similarRecommendations'
import { useBookDetail } from '../../hooks/queries/useBookDetail'
import { useSimilarBooks } from '../../hooks/queries/useSimilarBooks'
import { toErrorMessage } from '../../services/httpError'
import type { Book } from '../../types/Book'
import { bookDetailPageStyles } from './bookDetailPage.styles'

/**
 * Página de detalle de libro.
 *
 * Responsabilidades:
 * - Cargar detalle por `bookId` de ruta.
 * - Cargar recomendaciones similares en paralelo.
 * - Renderizar estados independientes de ambas consultas.
 */
export const BookDetailPage = () => {
  const navigate = useNavigate()
  const { bookId } = useParams<{ bookId: string }>()
  const { data: detail, isLoading: isDetailLoading, isError: isDetailError, error: detailError } = useBookDetail(bookId ?? null)
  const similarBooksCount = 10
  const { data: similarResponse, isLoading: isSimilarLoading, isError: isSimilarError, error: similarError } = useSimilarBooks(bookId ?? null, similarBooksCount)

  /** Modelo de detalle normalizado para consumo de UI. */
  const book: Book | null = detail ?? null
  /** Lista final de similares acotada al tamaño de presentación. */
  const similar = (similarResponse?.similar_books ?? []).slice(0, similarBooksCount)
  const similarErrorMessage = isSimilarError && similarError ? toErrorMessage(similarError) : undefined

  return (
    <>
      {/* Barra superior */}
      <BookDetailHeader onBackHome={() => navigate('/')} onBackList={() => navigate(-1)} />

      <Container maxWidth="xl" sx={bookDetailPageStyles.container}>
        <Stack spacing={bookDetailPageStyles.contentSpacing}>

        {isDetailLoading && <BookDetailInfoSkeleton />}

        {isDetailError && detailError && <Alert severity="error">{toErrorMessage(detailError)}</Alert>}

        {/* Sección de detalle del libro */}
        {!isDetailLoading && !isDetailError && book && <BookDetailInfo book={book} />}

        {/* Sección de recomendaciones similares */}
        <Stack spacing={bookDetailPageStyles.similarSectionSpacing} sx={bookDetailPageStyles.similarSection}>
          {/* Título de la sección */}
          <Typography
            variant="h6"
            sx={bookDetailPageStyles.similarTitle}
          >
            Recomendaciones similares
          </Typography>

          {isSimilarLoading && <SimilarRecommendationsSkeleton items={similarBooksCount} />}

          {isSimilarError && similarErrorMessage && <Alert severity="error">{similarErrorMessage}</Alert>}

          {!isSimilarLoading && !isSimilarError && similar.length === 0 && (
            <Typography variant="body2" sx={bookDetailPageStyles.similarEmptyState}>
              No hay sugerencias disponibles.
            </Typography>
          )}

          {!isSimilarLoading && !isSimilarError && similar.length > 0 && (
            <SimilarRecommendations
              books={similar}
              onBookClick={(id) => navigate(`/book/${id}`)}
            />
          )}
        </Stack>
      </Stack>
    </Container>
    </>
  )
}
