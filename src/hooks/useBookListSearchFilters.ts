import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { parseFiniteNumber } from '../utils/toNumber'

/** Clave de persistencia local para tamaño de página del listado. */
const PAGE_SIZE_STORAGE_KEY = 'libris:list-page-size'
/** Nombre del parámetro de página en query string. */
const PAGE_QUERY_PARAM = 'page'
/** Valor por defecto de tamaño de página. */
const DEFAULT_PAGE_SIZE = 15

/** Valores permitidos para tamaño de página en UI. */
const PAGE_SIZE_OPTIONS = [15, 30, 60]

/**
 * Lee `pageSize` desde localStorage validando contra opciones permitidas.
 *
 * Este es el único estado de listado persistido fuera de URL.
 * Si el dato no existe o es inválido, aplica `DEFAULT_PAGE_SIZE`.
 */
const getInitialPageSize = (): number => {
  const raw = localStorage.getItem(PAGE_SIZE_STORAGE_KEY)
  const parsed = parseFiniteNumber(raw)

  return parsed !== undefined && PAGE_SIZE_OPTIONS.includes(parsed) ? parsed : DEFAULT_PAGE_SIZE
}

/**
 * Convierte un filtro visible (`clave: valor`) a entrada de query param.
 *
 * @param filter Filtro de UI.
 * @returns Tupla `[key, value]` o `undefined` si el formato es inválido.
 */
const toFilterParamEntry = (filter: string): [string, string] | undefined => {
  const normalized = filter.trim()
  const separatorIndex = normalized.indexOf(':')

  if (separatorIndex <= 0) {
    return undefined
  }

  const key = normalized.slice(0, separatorIndex).trim().toLowerCase()
  const value = normalized.slice(separatorIndex + 1).trim().toLowerCase()

  if (!key || !value) {
    return undefined
  }

  return [key, value]
}

/**
 * Reconstruye chips/filtros visibles a partir de la URL actual.
 *
 * Incluye todos los query params salvo `page`, y normaliza formato
 * a `clave: valor` para su renderizado en la barra de búsqueda.
 */
const getFiltersFromQueryParams = (searchParams: URLSearchParams): string[] => {
  const values = Array.from(searchParams.entries())
    .filter(([key]) => key !== PAGE_QUERY_PARAM)
    .map(([key, value]) => `${key.toLowerCase()}: ${value.toLowerCase()}`)
    .filter((value) => value.trim().length > 0)

  return Array.from(new Set(values))
}

/**
 * Extrae y valida el número de página desde query string.
 *
 * @returns Página válida (entero >= 1) o `undefined` si no es válida.
 */
const getPageFromQueryParams = (searchParams: URLSearchParams): number | undefined => {
  const raw = searchParams.get(PAGE_QUERY_PARAM)
  const parsed = parseFiniteNumber(raw)

  if (parsed === undefined || !Number.isInteger(parsed) || parsed < 1) {
    return undefined
  }

  return parsed
}

/**
 * Construye la query final a partir de filtros + página.
 *
 * Reglas:
 * - Deduplica filtros repetidos.
 * - Mantiene `page` explícita siempre.
 */
const buildSearchParamsFromFilters = (filters: string[], page: number): URLSearchParams => {
  const unique = new Set<string>()

  filters.forEach((filter) => {
    const entry = toFilterParamEntry(filter)
    if (!entry) {
      return
    }

    const [key, value] = entry
    unique.add(`${key}=${value}`)
  })

  const params = new URLSearchParams()
  Array.from(unique).forEach((entry) => {
    const separatorIndex = entry.indexOf('=')
    params.append(entry.slice(0, separatorIndex), entry.slice(separatorIndex + 1))
  })
  params.set(PAGE_QUERY_PARAM, String(page))

  return params
}

/**
 * Hook de estado de búsqueda del listado.
 *
 * Diseño:
 * - URL = fuente de verdad para filtros y página.
 * - localStorage = persistencia exclusiva de `pageSize`.
 *
 * Beneficios:
 * - Deep-linking/share de filtros vía URL.
 * - Estado reproducible al refrescar.
 * - Persistencia de preferencia de paginación entre sesiones.
 */
export const useBookListSearchFilters = () => {
  // Fuente de verdad: URL para filtros y página
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const filters = getFiltersFromQueryParams(searchParams)
  const page = getPageFromQueryParams(searchParams) ?? 1

  // Estado local de UI persistido en localStorage
  const [pageSize, setPageSize] = useState(getInitialPageSize)

  // Escritura centralizada de URL para mantener sincronía
  const updateUrl = (nextFilters: string[] = filters, nextPage: number = page) => {
    const params = buildSearchParamsFromFilters(nextFilters, nextPage)

    if (params.toString() !== searchParams.toString()) {
      navigate(`/list?${params.toString()}`, { replace: true })
    }
  }

  // Handlers públicos del listado
  const handleFiltersChange = (nextFilters: string[]) => updateUrl(nextFilters, 1)

  const handlePageChange = (nextPage: number) => updateUrl(filters, nextPage)

  const handlePageSizeChange = (nextPageSize: number) => {
    const safePageSize = PAGE_SIZE_OPTIONS.includes(nextPageSize) ? nextPageSize : DEFAULT_PAGE_SIZE
    setPageSize(safePageSize)
    localStorage.setItem(PAGE_SIZE_STORAGE_KEY, String(safePageSize))
    updateUrl(filters, 1)
  }

  const clearFilters = () => updateUrl([], 1)

  return {
    filters,
    page,
    pageSize,
    pageSizeOptions: PAGE_SIZE_OPTIONS,
    handleFiltersChange,
    handlePageChange,
    handlePageSizeChange,
    clearFilters,
  }
}
