import { Grid } from '@mui/material'
import type { Book, SearchBook } from '../../types/Book'
import { BookListCard } from './components/BookCard'
import { BookListCardSkeleton } from './components/BookCardSkeleton'
import { bookListStyles } from './bookList.styles'

/** Props del listado principal de libros. */
type BookListProps = {
  books: Array<Book | SearchBook>
  onBookClick: (bookId: number) => void
}

/** Props del skeleton de listado durante carga. */
type BookListSkeletonProps = {
  itemCount: number
}

/**
 * Renderiza una rejilla de libros usando `BookListCard`.
 *
 * Optimización de carga de imágenes:
 * - Las primeras 4 tarjetas se marcan con prioridad `high` (above-the-fold esperado).
 * - El resto usa prioridad `low` para no saturar red en listados largos.
 *
 * @param props Props del componente.
 * @param props.books Colección de libros de búsqueda/detalle resumido.
 * @param props.onBookClick Callback de navegación/selección por id.
 */
export const BookList = ({ books, onBookClick }: BookListProps) => {
  return (
    <Grid container spacing={bookListStyles.gridSpacing}>
      {books.map((book, index) => (
        <Grid key={book.id} size={bookListStyles.gridItemSize}>
          <BookListCard
            book={book}
            onClick={() => onBookClick(book.id)}
            imagePriority={index < 4 ? 'high' : 'low'}
          />
        </Grid>
      ))}
    </Grid>
  )
}

/**
 * Placeholder visual de la rejilla mientras se recuperan datos.
 */
export const BookListSkeleton = ({ itemCount }: BookListSkeletonProps) => {
  return (
    <Grid container spacing={bookListStyles.gridSpacing}>
      {Array.from({ length: itemCount }).map((_, index) => (
        <Grid key={index} size={bookListStyles.gridItemSize}>
          <BookListCardSkeleton />
        </Grid>
      ))}
    </Grid>
  )
}
