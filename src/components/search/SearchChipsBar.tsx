import AddRoundedIcon from '@mui/icons-material/AddRounded'
import ClearRoundedIcon from '@mui/icons-material/ClearRounded'
import SearchRoundedIcon from '@mui/icons-material/SearchRounded'
import { Box, Chip, IconButton, Paper, TextField, Tooltip } from '@mui/material'
import { useRef, useState } from 'react'
import { searchChipsBarStyles } from './searchChipsBar.styles'

/** Props del componente de búsqueda por chips. */
interface SearchChipsBarProps {
  value: string
  chips: string[]
  onValueChange: (value: string) => void
  onChipsChange: (chips: string[]) => void
  onClearFilters?: () => void
  placeholder?: string
}

/**
 * Barra de búsqueda con sintaxis avanzada basada en chips.
 *
 * Responsabilidades:
 * - Capturar texto libre y convertirlo a chips.
 * - Gestionar eliminación de chips existentes.
 * - Exponer acciones de limpiar filtros y ayuda de sintaxis contextual.
 */
export const SearchChipsBar = ({
  value,
  chips,
  onValueChange,
  onChipsChange,
  onClearFilters,
  placeholder,
}: SearchChipsBarProps) => {
  const [isFocused, setIsFocused] = useState(false)
  const searchBarRef = useRef<HTMLDivElement | null>(null)
  const normalizedValue = value.trim()
  const canClear = chips.length > 0 || normalizedValue.length > 0

  /**
   * Añade el valor actual como chip si es válido y no duplicado.
   * Tras añadir, limpia el input para continuar composición.
   */
  const addChip = () => {
    if (!normalizedValue || chips.includes(normalizedValue)) {
      return
    }

    onChipsChange([...chips, normalizedValue])
    onValueChange('')
  }

  /** Elimina un chip concreto de la colección activa. */
  const removeChip = (chipToRemove: string) => {
    onChipsChange(chips.filter((chip) => chip !== chipToRemove))
  }

  return (
    <Paper
      ref={searchBarRef}
      elevation={isFocused ? 6 : 1}
      sx={searchChipsBarStyles.root(isFocused)}
    >
      <Box sx={searchChipsBarStyles.contentRow}>
        <SearchRoundedIcon sx={searchChipsBarStyles.searchIcon} />

        {chips.map((chip) => (
          <Chip
            key={chip}
            label={chip}
            onDelete={() => removeChip(chip)}
            color="primary"
            variant="outlined"
            size="medium"
            sx={searchChipsBarStyles.chip}
          />
        ))}

        <Tooltip
          title="Ej: autores: Asimov, Ken Follet | géneros: Ciencia ficción, Acción | min-año: 1990 | max-año= 2010 | min-rating: 0.5 | max-rating: 0.9"
          placement="bottom"
          arrow
          followCursor={false}
          open={normalizedValue.length > 0}
          disableFocusListener
          disableHoverListener
          disableTouchListener
          slotProps={{
            popper: { anchorEl: searchBarRef.current },
            tooltip: { sx: searchChipsBarStyles.syntaxTooltip },
            arrow: { sx: searchChipsBarStyles.syntaxTooltipArrow },
          }}
        >
          <TextField
            variant="standard"
            placeholder={placeholder ?? 'Añade chips para filtrar resultados'}
            value={value}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onChange={(event) => onValueChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ',') {
                event.preventDefault()
                addChip()
              }
            }}
            slotProps={{ input: { disableUnderline: true } }}
            size="small"
            sx={searchChipsBarStyles.input}
          />
        </Tooltip>

        <Box sx={searchChipsBarStyles.actionsRow}>
          {onClearFilters && canClear && (
            <Tooltip title="Limpiar búsqueda" arrow>
              <IconButton
                size="small"
                sx={searchChipsBarStyles.actionButton}
                onClick={onClearFilters}
              >
                <ClearRoundedIcon />
              </IconButton>
            </Tooltip>
          )}
          
          <Tooltip title="Añadir búsqueda" arrow>
            <IconButton
              size="small"
              sx={searchChipsBarStyles.actionButton}
              onClick={addChip}
            >
              <AddRoundedIcon />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>
    </Paper>
  )
}
