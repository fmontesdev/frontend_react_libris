import { CircularProgress, Stack } from '@mui/material'
import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

/**
 * Carga diferida de páginas para optimizar el bundle inicial.
 */
const HomePage = lazy(
  async () => import('../pages/HomePage').then((module) => ({ default: module.HomePage }))
)
const BookListPage = lazy(
  async () => import('../pages/BookListPage').then((module) => ({ default: module.BookListPage })),
)
const BookDetailPage = lazy(
  async () => import('../pages/BookDetailPage').then((module) => ({ default: module.BookDetailPage })),
)
const NotFoundPage = lazy(
  async () => import('../pages/NotFoundPage').then((module) => ({ default: module.NotFoundPage })),
)

/**
 * Fallback visual usado mientras se resuelven chunks lazy de rutas.
 */
const RouteLoader = () => (
  <Stack alignItems="center" justifyContent="center" sx={{ minHeight: '60vh' }}>
    <CircularProgress />
  </Stack>
)

/**
 * Enrutador principal de la aplicación.
 *
 * Define rutas públicas:
 * - `/` inicio
 * - `/list` listado
 * - `/book/:bookId` detalle
 * - `/home` redirección legacy
 * - `*` fallback 404
 */
export const AppRouter = () => (
  <BrowserRouter>
    <Suspense fallback={<RouteLoader />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/list" element={<BookListPage />} />
        <Route path="/book/:bookId" element={<BookDetailPage />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  </BrowserRouter>
)
