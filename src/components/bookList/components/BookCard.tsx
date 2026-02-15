import StarOutlineIcon from '@mui/icons-material/StarOutline'
import { Box, Card, CardActionArea, Skeleton, Stack, Typography } from '@mui/material'
import { useEffect, useRef, useState } from 'react'
import type { Book, Rating, SearchBook } from '../../../types/Book'
import { bookListCardStyles } from './bookCard.styles'

/** Props de tarjeta de libro en listado. */
interface BookListCardProps {
  book: Book | SearchBook
  selected?: boolean
  onClick?: () => void
  /**
   * Prioridad de descarga de la portada.
   * `high` se usa en tarjetas above-the-fold; `low` en el resto.
   */
  imagePriority?: 'high' | 'low'
}

/**
 * Formatea el rating medio con dos decimales.
 *
 * @param rating Objeto rating opcional.
 * @returns Valor formateado o `N/D` si no es válido.
 */
const formatRating = (rating?: Rating | null): string => {
  const value = rating?.average

  if (value === null || value === undefined || !Number.isFinite(value)) {
    return 'N/D'
  }

  return value.toFixed(2)
}

/**
 * Tarjeta visual de libro para la rejilla de resultados.
 *
 * Incluye:
 * - Gestión de carga de imagen con skeleton.
 * - Overlay + banda inferior con metadatos.
 * - Soporte opcional de interacción mediante `CardActionArea`.
 */
export const BookListCard = ({ book, selected = false, onClick, imagePriority = 'low' }: BookListCardProps) => {
  const [isImageLoaded, setIsImageLoaded] = useState(false)

  /**
   * Referencia a la imagen para detectar cache caliente del navegador.
   */
  const imageRef = useRef<HTMLImageElement | null>(null)

  useEffect(() => {
    setIsImageLoaded(false)

    if (imageRef.current?.complete) {
      setIsImageLoaded(true)
    }
  }, [book.id, book.image])

  const authorsLabel =
    book.authors.length > 0 ? book.authors.map((author) => author.name).join(', ') : 'Autor desconocido'

  /**
   * Relación prioridad/carga:
   * - high -> eager: intenta descargar de inmediato.
   * - low -> lazy: difiere descarga hasta proximidad de viewport.
   */
  const imageLoadingMode = imagePriority === 'high' ? 'eager' : 'lazy'

  /**
   * Estrategia de imagen para tarjetas en rejilla:
   * - Carga condicional: tarjetas prioritarias en `eager`, resto en `lazy`.
   * - `decoding="async"`: reduce bloqueo del hilo principal al decodificar.
   * - `fetchPriority`: `high` para above-the-fold y `low` para el resto.
   */
  const content = (
    <Box sx={bookListCardStyles.content}>
      {!isImageLoaded && <Skeleton variant="rectangular" animation="wave" sx={bookListCardStyles.imageSkeleton} />}

      <Box
        ref={imageRef}
        className="book-image"
        component="img"
        src={book.image ?? 'https://placehold.co/500x700?text=Sin+Portada'}
        alt={`Portada de ${book.title}`}
        loading={imageLoadingMode}
        decoding="async"
        fetchPriority={imagePriority}
        onLoad={() => setIsImageLoaded(true)}
        onError={() => setIsImageLoaded(true)}
        sx={bookListCardStyles.image(isImageLoaded)}
      />

      <Box className="book-overlay" sx={bookListCardStyles.overlay} />

      <Box className="book-label-band" sx={bookListCardStyles.labelBand}>
        <Typography sx={bookListCardStyles.title}>{book.title}</Typography>

        <Typography sx={bookListCardStyles.authors}>{authorsLabel}</Typography>

        <Stack
          direction={bookListCardStyles.layout.ratingRowDirection}
          spacing={bookListCardStyles.layout.ratingRowSpacing}
          alignItems={bookListCardStyles.layout.ratingRowAlignItems}
          sx={bookListCardStyles.ratingRow}
        >
          <StarOutlineIcon sx={bookListCardStyles.ratingIcon} />
          <Typography sx={bookListCardStyles.ratingText}>{formatRating(book.rating)}</Typography>
        </Stack>
      </Box>
    </Box>
  )

  return (
    <Card variant="outlined" sx={bookListCardStyles.card(selected)}>
      {onClick ? (
        <CardActionArea onClick={onClick} sx={bookListCardStyles.actionArea}>
          {content}
        </CardActionArea>
      ) : (
        content
      )}
    </Card>
  )
}
