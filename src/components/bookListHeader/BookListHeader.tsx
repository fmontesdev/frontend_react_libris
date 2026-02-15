import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded'
import { Box, Button, Container, Stack, Typography, Tooltip } from '@mui/material'
import { bookListHeaderStyles } from './BookListHeader.styles'
import { SearchChipsBar } from '../search/SearchChipsBar'

/** Props de la cabecera del listado de libros. */
interface BookListHeaderProps {
  searchInput: string
  chips: string[]
  onSearchInputChange: (value: string) => void
  onChipsChange: (chips: string[]) => void
  onClearFilters: () => void
  onBackHome: () => void
}

/**
 * Cabecera fija de la página de listado.
 *
 * Contiene:
 * - Barra superior de navegación de retorno.
 * - Título/descripción contextual.
 * - `SearchChipsBar` para construcción de filtros.
 */
export const BookListHeader = ({
  searchInput,
  chips,
  onSearchInputChange,
  onChipsChange,
  onClearFilters,
  onBackHome,
}: BookListHeaderProps) => {
  return (
    <>
      <Box sx={bookListHeaderStyles.root}>
        <Box sx={bookListHeaderStyles.topBar}>
          <Container maxWidth="xl" sx={bookListHeaderStyles.topBarContainer}>
            <Tooltip title="Volver al home" arrow>
              <Button
                variant="text"
                startIcon={<ArrowBackRoundedIcon />}
                sx={bookListHeaderStyles.backButton}
                onClick={onBackHome}
              >
                Volver
              </Button>
            </Tooltip>
          </Container>
        </Box>

        <Box sx={bookListHeaderStyles.content}>
          <Container maxWidth="xl">
            <Stack spacing={bookListHeaderStyles.contentStack.spacing} sx={bookListHeaderStyles.contentStack}>
              <Stack
                direction={bookListHeaderStyles.titleRow.direction}
                spacing={bookListHeaderStyles.titleRow.spacing}
                justifyContent={bookListHeaderStyles.titleRow.justifyContent}
                alignItems={bookListHeaderStyles.titleRow.alignItems}
              >
                <Typography variant="h4">
                  Explora tus lecturas
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={bookListHeaderStyles.description}
                >
                  Descubre historias que encajan contigo y afina la búsqueda al instante
                </Typography>
              </Stack>

              <SearchChipsBar
                value={searchInput}
                chips={chips}
                onValueChange={onSearchInputChange}
                onChipsChange={onChipsChange}
                onClearFilters={onClearFilters}
                placeholder="Ej: autores: Asimov, géneros: Ciencia ficción, min-año: 1990, max-rating: 0.9"
              />
            </Stack>
          </Container>
        </Box>
      </Box>

      <Box sx={bookListHeaderStyles.spacer} />
    </>
  )
}
