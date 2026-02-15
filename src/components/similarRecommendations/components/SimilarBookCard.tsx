import { Box, Card, CardActionArea, Skeleton, Typography } from '@mui/material'
import { useEffect, useRef, useState } from 'react'
import type { SimilarBook } from '../../../types/Book'
import { similarBookCardStyles } from './similarBookCard.styles'

/** Props de tarjeta de libro similar. */
interface SimilarBookCardProps {
  book: SimilarBook
  selected?: boolean
  onClick?: () => void
}

/**
 * Tarjeta visual para una recomendación de libro similar.
 */
export const SimilarBookCard = ({ book, selected = false, onClick }: SimilarBookCardProps) => {
  const [isImageLoaded, setIsImageLoaded] = useState(false)

  /** Referencia de imagen para detectar carga desde caché del navegador. */
  const imageRef = useRef<HTMLImageElement | null>(null)

  useEffect(() => {
    setIsImageLoaded(false)

    if (imageRef.current?.complete) {
      setIsImageLoaded(true)
    }
  }, [book.id, book.image])

  /**
   * Las recomendaciones usan la misma política de optimización que el listado:
   * carga diferida y prioridad baja para minimizar competencia de red con contenido principal.
   */
  const content = (
    <Box sx={similarBookCardStyles.content}>
      {!isImageLoaded && (
        <Skeleton
          variant="rectangular"
          animation="wave"
          sx={similarBookCardStyles.imageSkeleton}
        />
      )}

      <Box
        ref={imageRef}
        className="book-image"
        component="img"
        src={book.image ?? 'https://placehold.co/500x700?text=Sin+Portada'}
        alt={`Portada de ${book.title}`}
        loading="lazy"
        decoding="async"
        fetchPriority="low"
        onLoad={() => setIsImageLoaded(true)}
        onError={() => setIsImageLoaded(true)}
        sx={similarBookCardStyles.image(isImageLoaded)}
      />

      <Box className="book-overlay" sx={similarBookCardStyles.overlay} />

      <Box className="book-label-band" sx={similarBookCardStyles.labelBand}>
        <Typography sx={similarBookCardStyles.title}>{book.title}</Typography>
      </Box>
    </Box>
  )

  return (
    <Card variant="outlined" sx={similarBookCardStyles.card(selected)}>
      {onClick ? (
        <CardActionArea onClick={onClick} sx={similarBookCardStyles.actionArea}>
          {content}
        </CardActionArea>
      ) : (
        content
      )}
    </Card>
  )
}
