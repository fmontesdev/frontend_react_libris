import { Box, ButtonBase, Typography } from '@mui/material'
import { authorsOfDayStyles } from './authorsOfDay.styles'

/** Entidad de autor renderizable en el muro diario. */
type AuthorListItem = {
  id: string | number
  name: string
}

/** Props de la sección de autores del día. */
type AuthorsOfDaySectionProps = {
  authors?: AuthorListItem[]
  onAuthorClick: (author: AuthorListItem) => void
}

/**
 * Sección visual tipo “muro” con autores destacados del día.
 */
export const AuthorsOfDaySection = ({
  authors,
  onAuthorClick,
}: AuthorsOfDaySectionProps) => {
  return (
    <Box sx={authorsOfDayStyles.wall(authors?.length)}>
      {authors?.map((author, index) => {
        const position = authorsOfDayStyles.getPosition(index)
        const isLongName = author.name.length > 20
        const adjustedLeft = isLongName && position.left > 65 ? position.left - 8 : position.left

        return (
          <Box
            key={author.id}
            sx={authorsOfDayStyles.item(position.top, adjustedLeft, index)}
          >
            <ButtonBase onClick={() => onAuthorClick(author)} sx={authorsOfDayStyles.button}>
              <Typography
                className="author-text"
                sx={authorsOfDayStyles.text(index)}
              >
                {author.name}
              </Typography>
            </ButtonBase>
          </Box>
        )
      })}
    </Box>
  )
}
