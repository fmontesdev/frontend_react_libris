import { alpha, type SxProps, type Theme } from '@mui/material/styles'

/**
 * Estilos del bloque de información detallada del libro y su skeleton.
 */
export const bookDetailInfoStyles = {
  contentSpacing: 1.55,
  root: {
    display: { xs: 'block', md: 'flex' },
    borderStyle: 'solid',
    borderWidth: 1,
    borderColor: 'divider',
    borderRadius: 2.25,
    overflow: 'hidden',
    bgcolor: 'background.paper',
  } as SxProps<Theme>,
  imageWrap: {
    width: { xs: '100%', md: 'auto' },
    display: 'flex',
    justifyContent: 'flex-start',
  } as SxProps<Theme>,
  imageShell: {
    position: 'relative',
    width: { xs: '90%', md: 460 },
    maxWidth: '100%',
    aspectRatio: '2 / 3',
    overflow: 'hidden',
  } as SxProps<Theme>,
  image: (isLoaded = true): SxProps<Theme> => ({
    width: '100%',
    height: '100%',
    display: 'block',
    objectFit: 'cover',
    opacity: isLoaded ? 1 : 0,
    transition: 'opacity 260ms ease',
  }),
  imageSkeleton: {
    position: 'absolute',
    inset: 0,
    transform: 'none',
  } as SxProps<Theme>,
  textSection: ((theme) => ({
    flex: 1,
    minWidth: 0,
    position: 'relative',
    overflow: 'hidden',
    background: `linear-gradient(90deg, ${alpha(theme.palette.background.default, 0.99)} 0%, ${alpha(theme.palette.background.default, 0.92)} 36%, ${alpha(theme.palette.common.black, 0.2)} 100%)`,
    '&::before': {
      content: '""',
      position: 'absolute',
      inset: 0,
      background: `linear-gradient(90deg, ${alpha(theme.palette.primary.main, 0.18)} 0%, ${alpha(theme.palette.primary.main, 0.08)} 32%, transparent 72%)`,
      pointerEvents: 'none',
    },
  })) as SxProps<Theme>,
  contentStack: {
    position: 'relative',
    zIndex: 1,
    px: { xs: 2.6, md: 3.3 },
    py: { xs: 1.7, md: 2.1 },
  } as SxProps<Theme>,
  title: {
    fontWeight: 800,
    lineHeight: 1.08,
    letterSpacing: -0.2,
  } as SxProps<Theme>,
  detailLabel: {
    fontWeight: 700,
    color: 'primary.main',
    mr: 0.8,
  } as SxProps<Theme>,
  detailValue: {
    color: 'text.primary',
    fontWeight: 500,
  } as SxProps<Theme>,
  detailValueStrong: {
    color: 'text.primary',
    fontWeight: 700,
  } as SxProps<Theme>,
  ratingValue: {
    color: 'primary.light',
    fontWeight: 800,
  } as SxProps<Theme>,
  descriptionBlock: {
    pt: 0.8,
  } as SxProps<Theme>,
  descriptionLabel: {
    display: 'block',
    mb: 0.4,
    fontWeight: 700,
    color: 'primary.main',
  } as SxProps<Theme>,
  descriptionText: {
    display: '-webkit-box',
    overflow: 'hidden',
    WebkitBoxOrient: 'vertical',
    WebkitLineClamp: 17,
    whiteSpace: 'pre-line',
    color: 'text.primary',
    fontWeight: 500,
    lineHeight: 1.5,
  } as SxProps<Theme>,
  skeletonTitle: {
    width: '75%',
    height: 56,
  } as SxProps<Theme>,
  skeletonMetaLine1: {
    width: '68%',
    height: 28,
  } as SxProps<Theme>,
  skeletonMetaLine2: {
    width: '55%',
    height: 28,
  } as SxProps<Theme>,
  skeletonMetaLine3: {
    width: '48%',
    height: 28,
  } as SxProps<Theme>,
  skeletonMetaLine4: {
    width: '42%',
    height: 28,
  } as SxProps<Theme>,
  skeletonMetaLine5: {
    width: '35%',
    height: 28,
  } as SxProps<Theme>,
  skeletonDescriptionLabel: {
    width: 120,
    height: 24,
  } as SxProps<Theme>,
  skeletonDescriptionLine1: {
    width: '100%',
    height: 24,
  } as SxProps<Theme>,
  skeletonDescriptionLine2: {
    width: '95%',
    height: 24,
  } as SxProps<Theme>,
  skeletonDescriptionLine3: {
    width: '90%',
    height: 24,
  } as SxProps<Theme>,
}
