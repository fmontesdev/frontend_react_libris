const GENRES_BATCH_SIZE = 9
const INITIAL_GENRES_LAYOUT = {
  reservedViewportSpace: 260,
  estimatedRowHeight: 170,
  minRows: 3,
  maxRows: 9,
  extraRows: 1,
} as const

/** Calcula número de columnas de grid según ancho de viewport. */
const getColumnsByWidth = (width: number): number => {
  if (width >= 1200) return 4
  if (width >= 900) return 3
  if (width >= 600) return 2
  return 1
}

/** Estima filas iniciales de género según alto utilizable de viewport. */
const getInitialRows = (viewportHeight: number): number => {
  const usableHeight = Math.max(0, viewportHeight - INITIAL_GENRES_LAYOUT.reservedViewportSpace)
  const computedRows = Math.ceil(usableHeight / INITIAL_GENRES_LAYOUT.estimatedRowHeight) + INITIAL_GENRES_LAYOUT.extraRows

  return Math.min(INITIAL_GENRES_LAYOUT.maxRows, Math.max(INITIAL_GENRES_LAYOUT.minRows, computedRows))
}

/** Umbral de scroll (0-1) para disparar carga incremental de géneros. */
export const GENRES_SCROLL_THRESHOLD = 0.45

/**
 * Calcula cantidad inicial de géneros a renderizar.
 *
 * Considera viewport para precargar suficientes cards y evitar pantallas vacías.
 */
export const getInitialGenresCount = (totalGenres: number): number => {
  if (typeof window === 'undefined') {
    return Math.min(GENRES_BATCH_SIZE, totalGenres)
  }

  const columns = getColumnsByWidth(window.innerWidth)
  const rows = getInitialRows(window.innerHeight)
  const initialCount = rows * columns

  return Math.min(totalGenres, Math.max(GENRES_BATCH_SIZE, initialCount))
}

/**
 * Incrementa el total visible en lotes fijos sin superar el total disponible.
 */
export const getNextVisibleGenres = (currentVisibleGenres: number, totalGenres: number): number => {
  return Math.min(currentVisibleGenres + GENRES_BATCH_SIZE, totalGenres)
}
