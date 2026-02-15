import { Alert, CircularProgress, Container, Grid, Stack, Typography } from '@mui/material'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthorsOfDaySection } from '../../components/authorsOfDay/AuthorsOfDay'
import { authorsOfDayStyles } from '../../components/authorsOfDay/authorsOfDay.styles'
import { GenresSection } from '../../components/genres'
import { HomeHero } from '../../components/homeHero/HomeHero'
import { GENRES } from '../../data/genresData'
import { useAuthors } from '../../hooks/queries/useAuthors'
import { toErrorMessage } from '../../services/httpError'
import { getDailyAuthorSearchTerm } from '../../utils/authorsOfDay'
import { getInitialGenresCount, getNextVisibleGenres } from '../../utils/genresInfiniteScroll'
import { homePageStyles } from './homePage.styles'

/**
 * Página de inicio.
 *
 * Responsabilidades:
 * - Renderizar hero y secciones principales (géneros + autores del día).
 * - Resolver autor semilla diario para contenido dinámico reproducible.
 * - Redirigir al listado construyendo query params iniciales.
 */
export const HomePage = () => {
  const navigate = useNavigate()
  const [visibleGenres, setVisibleGenres] = useState(() => getInitialGenresCount(GENRES.length))
  const genresToRender = useMemo(() => GENRES.slice(0, visibleGenres), [visibleGenres])
  const dailyAuthorTerm = useMemo(() => getDailyAuthorSearchTerm(), [])
  const { data: authorsResponse, isLoading, isError, error } = useAuthors(dailyAuthorTerm, 52, 0)
  const authors = authorsResponse?.authors

  /** Incrementa de forma controlada la cantidad de géneros visibles en pantalla. */
  const loadMoreGenres = () => {
    setVisibleGenres((current) => getNextVisibleGenres(current, GENRES.length))
  }

  /**
   * Navega al listado inicializando filtro único y página 1 en URL.
   *
   * @param key Clave de filtro (`autor`, `genero`, etc.).
   * @param value Valor de filtro.
   */
  const navigateToListWithParam = (key: string, value: string) => {
    const params = new URLSearchParams()
    params.set(key.toLowerCase(), value.toLowerCase())
    params.set('page', '1')
    navigate(`/list?${params.toString()}`)
  }

  return (
    <>
      {/* Hero */}
      <HomeHero genresCount={GENRES.length} authorsCount={authors?.length ?? 0} />

      <Container maxWidth="xl" sx={homePageStyles.container}>
        <Grid
          container
          rowSpacing={homePageStyles.mainGridRowSpacing}
          columnSpacing={homePageStyles.mainGridColumnSpacing}
          alignItems="start"
        >
          {/* Géneros */}
          <Grid size={homePageStyles.genresGridSize}>
            <GenresSection
              genresToRender={genresToRender}
              totalGenres={GENRES.length}
              onLoadMoreGenres={loadMoreGenres}
              onGenreClick={(genre) =>
                navigateToListWithParam('genero', genre.label)
              }
            />
          </Grid>

          {/* Autores del día */}
          <Grid
            size={homePageStyles.authorsGridSize}
            sx={homePageStyles.sidebarGrid}
          >
            <Stack spacing={homePageStyles.authorsStateStackSpacing} sx={authorsOfDayStyles.sectionContainer}>
              <Typography variant="h6" sx={authorsOfDayStyles.title}>
                Autores del día
              </Typography>

              {isLoading && (
                <Stack
                  direction={homePageStyles.authorsLoadingStack.direction}
                  alignItems={homePageStyles.authorsLoadingStack.alignItems}
                  spacing={homePageStyles.authorsLoadingStack.spacing}
                >
                  <CircularProgress size={homePageStyles.authorsLoadingIndicatorSize} />
                  <Typography variant="body2">Cargando autores...</Typography>
                </Stack>
              )}

              {isError && error && <Alert severity="error">{toErrorMessage(error)}</Alert>}

              {!isLoading && !isError && (
                <AuthorsOfDaySection
                  authors={authors}
                  onAuthorClick={(author) =>
                    navigateToListWithParam('autor', author.name)
                  }
                />
              )}
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </>
  )
}
