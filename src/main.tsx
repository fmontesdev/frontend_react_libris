import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { CssBaseline, ThemeProvider } from '@mui/material'
import { AppRouter } from './app/routes/AppRouter.tsx'
import { QueryProvider } from './app/providers/QueryProvider.tsx'
import { muiTheme } from './theme/muiTheme.ts'

/**
 * Entry point de la aplicación web.
 *
 * Composición raíz:
 * - `StrictMode`: detección temprana de side effects en desarrollo.
 * - `ThemeProvider` + `CssBaseline`: sistema visual global MUI.
 * - `QueryProvider`: estado remoto/caché con React Query.
 * - `AppRouter`: navegación declarativa por rutas.
 */
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider theme={muiTheme}>
      <CssBaseline />
      <QueryProvider>
        <AppRouter />
      </QueryProvider>
    </ThemeProvider>
  </StrictMode>,
)
