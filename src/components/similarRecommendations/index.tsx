import { Grid } from '@mui/material'
import type { SimilarBook } from '../../types/Book'
import { SimilarBookCard } from './components/SimilarBookCard'
import { SimilarBookCardSkeleton } from './components/SimilarBookCardSkeleton'
import { similarRecommendationsStyles } from './similarRecommendations.styles'

/** Props de recomendaciones similares. */
type SimilarRecommendationsProps = {
  books: SimilarBook[]
  onBookClick: (bookId: number) => void
}

/** Props de skeleton de recomendaciones. */
type SimilarRecommendationsSkeletonProps = {
  items?: number
}

/**
 * Rejilla de recomendaciones de libros similares.
 */
export const SimilarRecommendations = ({ books, onBookClick }: SimilarRecommendationsProps) => {
  return (
    <Grid container spacing={similarRecommendationsStyles.gridSpacing}>
      {books.map((book) => (
        <Grid key={book.id} size={similarRecommendationsStyles.cardGridSize}>
          <SimilarBookCard book={book} onClick={() => onBookClick(book.id)} />
        </Grid>
      ))}
    </Grid>
  )
}

/**
 * Placeholder de la rejilla de recomendaciones durante carga.
 */
export const SimilarRecommendationsSkeleton = ({ items = 10 }: SimilarRecommendationsSkeletonProps) => {
  return (
    <Grid container spacing={similarRecommendationsStyles.gridSpacing}>
      {Array.from({ length: items }).map((_, index) => (
        <Grid key={index} size={similarRecommendationsStyles.cardGridSize}>
          <SimilarBookCardSkeleton />
        </Grid>
      ))}
    </Grid>
  )
}
