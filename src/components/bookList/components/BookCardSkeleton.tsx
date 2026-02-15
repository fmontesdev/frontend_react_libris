import { Box, Skeleton, Stack } from '@mui/material'
import { bookListCardStyles } from './bookCard.styles'

/**
 * Placeholder de una tarjeta de libro durante carga.
 */
export const BookListCardSkeleton = () => {
  return (
    <Box sx={bookListCardStyles.cardShell}>
      <Skeleton variant="rectangular" animation="wave" sx={bookListCardStyles.imageSkeleton} />

      <Box sx={bookListCardStyles.labelBand}>
        <Stack spacing={bookListCardStyles.layout.skeletonStackSpacing}>
          <Skeleton variant="text" animation="wave" sx={bookListCardStyles.skeletonTitle} />
          <Skeleton variant="text" animation="wave" sx={bookListCardStyles.skeletonAuthors} />
          <Skeleton variant="text" animation="wave" sx={bookListCardStyles.skeletonRating} />
        </Stack>
      </Box>
    </Box>
  )
}
