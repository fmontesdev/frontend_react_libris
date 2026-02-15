import { Box, Container, Grid, Stack, Typography } from '@mui/material'
import { homeHeroStyles } from './homeHero.styles'

/** Props métricas del hero de inicio. */
type HomeHeroProps = {
  genresCount: number
  authorsCount: number
}

/**
 * Hero principal de la Home con marca, propuesta de valor y métricas.
 */
export const HomeHero = ({ genresCount, authorsCount }: HomeHeroProps) => {
  return (
    <Box sx={homeHeroStyles.container}>
      <Container maxWidth="xl">
        <Grid container spacing={homeHeroStyles.layout.mainGridSpacing} alignItems="stretch" sx={homeHeroStyles.grid}>
          <Grid size={{ xs: 12, md: 7 }} sx={homeHeroStyles.leftColumn}>
            <Box sx={homeHeroStyles.chip}>
              Descubrimiento diario
            </Box>

          <Stack
            direction={homeHeroStyles.layout.brandRowDirection}
            spacing={homeHeroStyles.layout.brandRowSpacing}
            alignItems={homeHeroStyles.layout.brandRowAlignItems}
            sx={homeHeroStyles.brandRow}
          >
            <Box sx={homeHeroStyles.logoWrap}>
              <Box
                component="svg"
                viewBox="0 0 24 24"
                aria-label="Libris logo"
                sx={homeHeroStyles.logoIcon}
              >
                <path
                  d="M12 8c-1.85-1.52-4.07-2.3-6.5-2.3-1 0-1.9.1-2.7.3v10.9c.8-.2 1.7-.3 2.7-.3 2.43 0 4.65.78 6.5 2.3m0-10.9c1.85-1.52 4.07-2.3 6.5-2.3 1 0 1.9.1 2.7.3v10.9c-.8-.2-1.7-.3-2.7-.3-2.43 0-4.65.78-6.5 2.3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
                <path d="M12 8v10.9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" opacity="0.92" />
              </Box>
            </Box>

            <Typography sx={homeHeroStyles.title}>
              Libris
            </Typography>
          </Stack>

          <Typography variant="h5" sx={homeHeroStyles.subtitle}>
            Encuentra la lectura perfecta en menos de un minuto
          </Typography>

          <Typography variant="body1" sx={homeHeroStyles.description}>
            Explora géneros, descubre autores destacados y entra en las listas para decidir rápido qué leer hoy
          </Typography>
          </Grid>

          <Grid size={{ xs: 12, md: 5 }}>
            <Stack spacing={homeHeroStyles.layout.rightColumnSpacing} sx={homeHeroStyles.rightColumn}>
              <Typography variant="h6" sx={homeHeroStyles.rightTitle}>
                Hoy en Libris
              </Typography>

              <Grid container spacing={homeHeroStyles.layout.statsGridSpacing}>
                <Grid size={6}>
                  <Box sx={homeHeroStyles.metricCard('primary')}>
                    <Typography variant="h5" sx={homeHeroStyles.metricValue}>
                      {genresCount}+
                    </Typography>
                    <Typography variant="caption" sx={homeHeroStyles.metricLabel}>Géneros</Typography>
                  </Box>
                </Grid>

                <Grid size={6}>
                  <Box sx={homeHeroStyles.metricCard('secondary')}>
                    <Typography variant="h5" sx={homeHeroStyles.metricValue}>
                      {authorsCount}
                    </Typography>
                    <Typography variant="caption" sx={homeHeroStyles.metricLabel}>Autores del día</Typography>
                  </Box>
                </Grid>
              </Grid>

              <Box sx={homeHeroStyles.rightDescriptionWrap}>
                <Typography variant="body2" sx={homeHeroStyles.rightDescription}>
                  Empieza por un género o por un autor y navega con resultados rápidos y claros
                </Typography>
              </Box>
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </Box>
  )
}
