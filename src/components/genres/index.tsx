import { Box, Grid, Stack, Typography } from '@mui/material'
import InfiniteScroll from 'react-infinite-scroll-component'
import type { GenreItem } from '../../data/genresData'
import { GENRES_SCROLL_THRESHOLD } from '../../utils/genresInfiniteScroll'
import { GenreCard } from './components/GenreCard'
import { genresSectionStyles } from './Genres.styles'

/** Props de la sección de géneros con carga incremental. */
interface GenresSectionProps {
  genresToRender: GenreItem[]
  totalGenres: number
  onLoadMoreGenres: () => void
  onGenreClick: (genre: GenreItem) => void
}

/**
 * Sección de géneros con infinite scroll.
 *
 * Gestiona visualización incremental y delega la interacción de cada card
 * al callback de navegación/filtro.
 */
export const GenresSection = ({
  genresToRender,
  totalGenres,
  onLoadMoreGenres,
  onGenreClick,
}: GenresSectionProps) => {
  return (
    <Stack spacing={genresSectionStyles.layout.stackSpacing}>
      <Box sx={genresSectionStyles.stickyTitleContainer}>
        <Typography variant="h6" sx={genresSectionStyles.title}>
          Géneros
        </Typography>
      </Box>

      <InfiniteScroll
        dataLength={genresToRender.length}
        next={onLoadMoreGenres}
        hasMore={genresToRender.length < totalGenres}
        scrollThreshold={GENRES_SCROLL_THRESHOLD}
        loader={<></>}
        style={genresSectionStyles.infiniteScroll}
      >
        <Grid container spacing={genresSectionStyles.layout.gridSpacing}>
          {genresToRender.map((genre) => (
            <Grid key={genre.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
              <GenreCard genre={genre} onClick={onGenreClick} />
            </Grid>
          ))}
        </Grid>
      </InfiniteScroll>
    </Stack>
  )
}
