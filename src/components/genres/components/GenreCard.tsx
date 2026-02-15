import { Box, ButtonBase, Card, Typography } from '@mui/material'
import type { GenreItem } from '../../../data/genresData'
import { getGenreImage } from '../../../utils/genreImages'
import { genreCardStyles } from './GenreCard.styles'

/** Props de tarjeta individual de género. */
interface GenreCardProps {
  genre: GenreItem
  onClick: (genre: GenreItem) => void
}

/**
 * Tarjeta interactiva de género para navegación a listado filtrado.
 */
export const GenreCard = ({ genre, onClick }: GenreCardProps) => {
  return (
    <Card variant="outlined" sx={genreCardStyles.card}>
      <ButtonBase sx={genreCardStyles.cardButton} onClick={() => onClick(genre)}>
        <Box
          className="genre-image"
          component="img"
          src={getGenreImage(genre.id)}
          alt={genre.label}
          sx={genreCardStyles.image}
        />

        <Box className="genre-overlay" sx={genreCardStyles.overlay} />

        <Box className="genre-label-band" sx={genreCardStyles.labelBand}>
          <Typography sx={genreCardStyles.labelText}>
            {genre.label}
          </Typography>
        </Box>
      </ButtonBase>
    </Card>
  )
}
