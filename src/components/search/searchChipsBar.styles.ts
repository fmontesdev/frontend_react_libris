import { alpha, type SxProps, type Theme } from '@mui/material/styles'

/**
 * Estilos de `SearchChipsBar`.
 *
 * Incluye:
 * - Contenedor con realce por foco.
 * - Chips con interacción específica sobre icono de borrado.
 * - Tooltip de sintaxis con estética alineada al header.
 */
export const searchChipsBarStyles = {
  root: (isFocused: boolean): SxProps<Theme> => (theme) => ({
    px: 1,
    py: 0.7,
    borderRadius: 3,
    border: '1px solid',
    borderColor: isFocused ? alpha(theme.palette.primary.light, 0.6) : alpha(theme.palette.primary.main, 0.28),
    bgcolor: alpha(theme.palette.background.default, 0.72),
    backgroundImage: `linear-gradient(180deg, ${alpha(theme.palette.background.default, 0.94)} 0%, ${alpha(theme.palette.background.default, 0.8)} 100%)`,
    boxShadow: isFocused
      ? `0 0 0 1px ${alpha(theme.palette.primary.light, 0.22)} inset, 0 0 16px ${alpha(theme.palette.primary.main, 0.24)}`
      : `0 0 0 1px ${alpha(theme.palette.primary.main, 0.1)} inset`,
    transition: 'border-color 180ms ease, box-shadow 180ms ease, background-color 180ms ease',
  }),
  contentRow: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 0.9,
  } as SxProps<Theme>,
  chip: ((theme) => ({
    height: 29,
    borderWidth: 1.2,
    borderColor: alpha(theme.palette.primary.main, 0.9),
    bgcolor: alpha(theme.palette.primary.main, 0),
    boxShadow: `0 0 0 1px ${alpha(theme.palette.primary.main, 0.2)} inset, 0 0 10px ${alpha(theme.palette.primary.main, 0.2)}`,
    '& .MuiChip-label': {
      px: 1.2,
      color: alpha(theme.palette.primary.main, 0.9),
      fontWeight: 700,
    },
    '& .MuiChip-deleteIcon': {
      color: alpha(theme.palette.primary.main, 0.9),
    },
    '&:has(.MuiChip-deleteIcon:hover)': {
      bgcolor: alpha(theme.palette.primary.main, 0.15),
      borderColor: alpha(theme.palette.primary.main, 0.9),
      boxShadow: `0 0 0 1px ${alpha(theme.palette.primary.main, 0.22)} inset, 0 0 10px ${alpha(theme.palette.primary.main, 0.22)}`,
      '& .MuiChip-label': {
        color: alpha(theme.palette.primary.main, 0.9),
      },
      '& .MuiChip-deleteIcon': {
        color: alpha(theme.palette.primary.main, 0.9),
      },
    },
    '&:focus-within': {
      borderColor: alpha(theme.palette.primary.main, 1),
    },
  })) as SxProps<Theme>,
  input: ((theme) => ({
    flex: 1,
    minWidth: 160,
    '& .MuiInputBase-input': {
      py: 0.25,
      color: theme.palette.common.white,
      '&::placeholder': {
        color: alpha(theme.palette.common.white, 0.72),
        opacity: 1,
      },
    },
  })) as SxProps<Theme>,
  searchIcon: {
    color: 'primary.light',
  } as SxProps<Theme>,
  actionsRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 0.1,
  } as SxProps<Theme>,
  syntaxTooltip: ((theme) => ({
    width: 'auto',
    maxWidth: 'none',
    bgcolor: alpha(theme.palette.primary.main, 0.25),
    color: theme.palette.primary.light,
    borderRadius: 999,
    border: '1px solid',
    borderColor: alpha(theme.palette.primary.main, 0.3),
    fontSize: '0.85rem',
    fontWeight: 600,
    px: 1.6,
    py: 0.7,
    boxShadow: `0 0 0 1px ${alpha(theme.palette.primary.main, 0.12)} inset`,
  })) as SxProps<Theme>,
  syntaxTooltipArrow: ((theme) => ({
    color: alpha(theme.palette.primary.main, 0.16),
  })) as SxProps<Theme>,
  actionButton: ((theme) => ({
    color: theme.palette.primary.light,
    '&:hover': {
      backgroundColor: alpha(theme.palette.primary.main, 0.16),
    },
  })) as SxProps<Theme>,
}
