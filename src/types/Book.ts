/** Identificadores bibliográficos opcionales del libro. */
export interface Identifiers {
  open_library_id?: string | null
  isbn_10?: string | null
  isbn_13?: string | null
}

/** Valoración agregada del libro. */
export interface Rating {
  average: number
}

/** Entidad de autor usada en dominio/UI. */
export interface Author {
  id: string | number
  name: string
}

/** Respuesta de consulta de autores. */
export interface AuthorsResponse {
  authors: Author[]
}

/** Entidad completa de libro (detalle). */
export interface Book {
  id: number
  title: string
  subtitle?: string | null
  image?: string | null
  identifiers: Identifiers
  authors: Author[]
  publish_date?: number | null
  number_of_pages?: number | null
  description?: string | null
  rating?: Rating | null
}

/** Entidad resumida para resultados de búsqueda. */
export interface SearchBook {
  id: number
  title: string
  subtitle?: string | null
  image?: string | null
  authors: Author[]
  genres?: string[] | []
  rating?: Rating | null
}

/** Contrato de respuesta de búsqueda de libros. */
export interface SearchBooksResponse {
  available: number
  number: number
  offset: number
  books: SearchBook[][] | []
}

/** Entidad de libro similar en recomendaciones. */
export interface SimilarBook {
  id: number
  title: string
  subtitle?: string | null
  image?: string | null
}

/** Contrato de respuesta de recomendaciones similares. */
export interface SimilarBooksResponse {
  similar_books: SimilarBook[]
}
