import HomeRoundedIcon from '@mui/icons-material/HomeRounded'
import { Box, Button, Container, Stack, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { notFoundPageStyles } from './notFoundPage.styles'

/**
 * Página de fallback para rutas no registradas (404).
 */
export const NotFoundPage = () => {
  const navigate = useNavigate()

  return (
    <Box sx={notFoundPageStyles.root}>
      <Container maxWidth="md" sx={notFoundPageStyles.container}>
        <Stack spacing={2.2} alignItems="center" textAlign="center" sx={notFoundPageStyles.panel}>
          <Typography variant="overline" sx={notFoundPageStyles.codeText}>
            Error 404
          </Typography>

          <Typography variant="h4" sx={notFoundPageStyles.title}>
            Página no encontrada
          </Typography>

          <Typography color="text.secondary" sx={notFoundPageStyles.description}>
            La ruta que intentaste abrir no existe o fue movida. Puedes volver al inicio para seguir explorando Libris.
          </Typography>

          <Stack direction="row" spacing={1.2} sx={notFoundPageStyles.actions}>
            <Button
              variant="contained"
              startIcon={<HomeRoundedIcon />}
              sx={notFoundPageStyles.homeButton}
              onClick={() => navigate('/')}
            >
              Ir al inicio
            </Button>
          </Stack>
        </Stack>
      </Container>
    </Box>
  )
}
