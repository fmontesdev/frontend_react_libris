import { Box, Skeleton, Stack } from '@mui/material'
import { bookDetailInfoStyles } from './bookDetailInfo.styles'

/** Placeholder del panel de detalle mientras se carga la información. */
export const BookDetailInfoSkeleton = () => {
  return (
    <Box sx={bookDetailInfoStyles.root}>
      <Box sx={bookDetailInfoStyles.imageWrap}>
        <Box sx={bookDetailInfoStyles.imageShell}>
          <Skeleton variant="rectangular" animation="wave" sx={bookDetailInfoStyles.imageSkeleton} />
        </Box>
      </Box>

      <Box sx={bookDetailInfoStyles.textSection}>
        <Stack spacing={bookDetailInfoStyles.contentSpacing} sx={bookDetailInfoStyles.contentStack}>
          <Skeleton variant="text" animation="wave" sx={bookDetailInfoStyles.skeletonTitle} />

          <Skeleton variant="text" animation="wave" sx={bookDetailInfoStyles.skeletonMetaLine1} />
          <Skeleton variant="text" animation="wave" sx={bookDetailInfoStyles.skeletonMetaLine2} />
          <Skeleton variant="text" animation="wave" sx={bookDetailInfoStyles.skeletonMetaLine3} />
          <Skeleton variant="text" animation="wave" sx={bookDetailInfoStyles.skeletonMetaLine4} />
          <Skeleton variant="text" animation="wave" sx={bookDetailInfoStyles.skeletonMetaLine5} />

          <Box sx={bookDetailInfoStyles.descriptionBlock}>
            <Skeleton variant="text" animation="wave" sx={bookDetailInfoStyles.skeletonDescriptionLabel} />
            <Skeleton variant="text" animation="wave" sx={bookDetailInfoStyles.skeletonDescriptionLine1} />
            <Skeleton variant="text" animation="wave" sx={bookDetailInfoStyles.skeletonDescriptionLine2} />
            <Skeleton variant="text" animation="wave" sx={bookDetailInfoStyles.skeletonDescriptionLine3} />
          </Box>
        </Stack>
      </Box>
    </Box>
  )
}
