import { Box, Skeleton, Stack } from '@mui/material'
import { similarBookCardStyles } from './similarBookCard.styles'

/** Placeholder de tarjeta de libro similar durante carga. */
export const SimilarBookCardSkeleton = () => {
  return (
    <Box sx={similarBookCardStyles.cardSkeletonShell}>
      <Skeleton variant="rectangular" animation="wave" sx={similarBookCardStyles.imageSkeleton} />

      <Box sx={similarBookCardStyles.labelBand}>
        <Stack spacing={similarBookCardStyles.layout.skeletonStackSpacing}>
          <Skeleton variant="text" animation="wave" sx={similarBookCardStyles.skeletonTitleLine1} />
          <Skeleton variant="text" animation="wave" sx={similarBookCardStyles.skeletonTitleLine2} />
        </Stack>
      </Box>
    </Box>
  )
}
