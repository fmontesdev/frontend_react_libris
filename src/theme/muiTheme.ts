import { createTheme } from '@mui/material/styles'

/**
 * Tema global de MUI para Libris.
 *
 * Define:
 * - Paleta dark y tipografía base.
 * - Tokens de forma (borderRadius).
 * - Overrides de componentes y baseline visual de fondo.
 */
export const muiTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#3399ff',
      light: '#99ccff',
      dark: '#006ad3',
    },
    secondary: {
      main: '#66b2ff',
    },
    info: {
      main: '#006ad3',
      dark: '#0057af',
    },
    background: {
      default: '#141a20',
      paper: '#1a222b',
    },
    text: {
      primary: '#e6edf3',
      secondary: '#b2bfcd',
    },
    divider: '#344250',
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif',
    h4: {
      fontWeight: 800,
      letterSpacing: -0.4,
    },
    h6: {
      fontWeight: 700,
    },
    body2: {
      lineHeight: 1.45,
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: '#141a20',
          backgroundImage:
            'radial-gradient(1200px 500px at 10% -20%, rgba(51,153,255,0.12), transparent 58%), radial-gradient(900px 420px at 100% -10%, rgba(102,178,255,0.06), transparent 60%)',
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          backgroundAttachment: 'fixed',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: '#1a222b',
          borderColor: '#344250',
          boxShadow: 'none',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundColor: '#1a222b',
          borderColor: '#344250',
          boxShadow: 'none',
        },
      },
    },
    MuiButtonBase: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
      },
    },
  },
})
