import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded'
import HomeRoundedIcon from '@mui/icons-material/HomeRounded'
import { Box, Button, Container, IconButton, Stack, Tooltip } from '@mui/material'
import { bookDetailHeaderStyles } from './bookDetailHeader.styles'

/** Props de cabecera de detalle. */
type BookDetailHeaderProps = {
  onBackHome: () => void
  onBackList: () => void
}

/**
 * Cabecera fija de la página de detalle con acciones de navegación.
 */
export const BookDetailHeader = ({ onBackHome, onBackList }: BookDetailHeaderProps) => {
  return (
    <>
      <Box sx={bookDetailHeaderStyles.root}>
        <Box sx={bookDetailHeaderStyles.topBar}>
          <Container maxWidth="xl" sx={bookDetailHeaderStyles.topBarContainer}>
            <Stack direction="row" spacing={1}>
              <Tooltip title="Ir al home" arrow>
                <IconButton sx={bookDetailHeaderStyles.homeButton} onClick={onBackHome}>
                  <HomeRoundedIcon fontSize="small" />
                </IconButton>
              </Tooltip>

              <Tooltip title="Volver al listado" arrow>
                <Button
                  variant="text"
                  startIcon={<ArrowBackRoundedIcon />}
                  sx={bookDetailHeaderStyles.backButton}
                  onClick={onBackList}
                >
                  Volver
                </Button>
              </Tooltip>
            </Stack>
          </Container>
        </Box>
      </Box>

      <Box sx={bookDetailHeaderStyles.spacer} />
    </>
  )
}
