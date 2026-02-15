import { Box, Skeleton, Stack, Typography } from '@mui/material'
import { useEffect, useState } from 'react'
import type { Book } from '../../types/Book'
import { bookDetailInfoStyles } from './bookDetailInfo.styles'

/** Props de información detallada de libro. */
type BookDetailInfoProps = {
  book: Book
}

/**
 * Panel principal de detalle de libro.
 *
 * Renderiza portada, metadatos bibliográficos y descripción,
 * con skeleton de imagen hasta completar carga.
 */
export const BookDetailInfo = ({ book }: BookDetailInfoProps) => {
  const [isImageLoaded, setIsImageLoaded] = useState(false)

  useEffect(() => {
    setIsImageLoaded(false)
  }, [book.id, book.image])

  const formattedPublishDate =
    typeof book.publish_date === 'number' && book.publish_date > 0 ? book.publish_date : 'N/D'

  const formattedPages =
    typeof book.number_of_pages === 'number' && book.number_of_pages > 0 ? book.number_of_pages : 'N/D'

  const formattedRating =
    book.rating?.average !== undefined && book.rating?.average !== null
      ? book.rating.average.toFixed(2)
      : 'N/D'

  return (
    <Box sx={bookDetailInfoStyles.root}>
      {/* Imagen del libro */}
      <Box sx={bookDetailInfoStyles.imageWrap}>
        <Box sx={bookDetailInfoStyles.imageShell}>
          {!isImageLoaded && <Skeleton variant="rectangular" animation="wave" sx={bookDetailInfoStyles.imageSkeleton} />}
          {/*
            Portada principal del detalle:
            - `loading="eager"` y `fetchPriority="high"` para acelerar el LCP visual.
            - `decoding="async"` para mantener la UI reactiva durante la decodificación.
          */}
          <Box
            component="img"
            src={book.image ?? 'https://placehold.co/500x700?text=Sin+Portada'}
            alt={`Portada de ${book.title}`}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            onLoad={() => setIsImageLoaded(true)}
            onError={() => setIsImageLoaded(true)}
            sx={bookDetailInfoStyles.image(isImageLoaded)}
          />
        </Box>
      </Box>

      {/* Información del libro */}
      <Box sx={bookDetailInfoStyles.textSection}>
        <Stack spacing={bookDetailInfoStyles.contentSpacing} sx={bookDetailInfoStyles.contentStack}>
          <Typography variant="h4" sx={bookDetailInfoStyles.title}>
            {book.title}
          </Typography>

          <Box>
            <Typography component="span" variant="body2" sx={bookDetailInfoStyles.detailLabel}>Autores:</Typography>
            <Typography component="span" variant="body1" sx={bookDetailInfoStyles.detailValueStrong}>
              {book.authors.map((author) => author.name).join(', ') || 'N/D'}
            </Typography>
          </Box>

          <Box>
            <Typography component="span" variant="body2" sx={bookDetailInfoStyles.detailLabel}>ISBN:</Typography>
            <Typography component="span" variant="body1" sx={bookDetailInfoStyles.detailValue}>
              {book.identifiers?.isbn_13?.trim() || 'N/D'}
            </Typography>
          </Box>

          <Box>
            <Typography component="span" variant="body2" sx={bookDetailInfoStyles.detailLabel}>Fecha de publicación:</Typography>
            <Typography component="span" variant="body1" sx={bookDetailInfoStyles.detailValue}>
              {formattedPublishDate}
            </Typography>
          </Box>

          <Box>
            <Typography component="span" variant="body2" sx={bookDetailInfoStyles.detailLabel}>Número de páginas:</Typography>
            <Typography component="span" variant="body1" sx={bookDetailInfoStyles.detailValue}>
              {formattedPages}
            </Typography>
          </Box>

          <Box>
            <Typography component="span" variant="body2" sx={bookDetailInfoStyles.detailLabel}>Rating:</Typography>
            <Typography component="span" variant="body1" sx={bookDetailInfoStyles.ratingValue}>
              {formattedRating}
            </Typography>
          </Box>

          <Box sx={bookDetailInfoStyles.descriptionBlock}>
            <Typography variant="body2" sx={bookDetailInfoStyles.descriptionLabel}>Descripción</Typography>
            <Typography variant="body1" sx={bookDetailInfoStyles.descriptionText}>
              {book.description?.trim() ? book.description : 'N/D'}
            </Typography>
          </Box>
        </Stack>
      </Box>
    </Box>
  )
}
