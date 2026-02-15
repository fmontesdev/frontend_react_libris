import { z } from 'zod'

/** Esquema de lista de géneros en respuesta API. */
const genresSchema = z.array(z.string())

/** Esquema de identificadores bibliográficos. */
const identifiersSchema = z
  .object({
    open_library_id: z.string().nullable().optional(),
    isbn_10: z.string().nullable().optional(),
    isbn_13: z.string().nullable().optional(),
  })

/** Esquema de rating de libro. */
const ratingSchema = z.object({
  average: z.number(),
})

/** Esquema de autor tipado (id + nombre). */
export const authorsSchema = z.array(
  z.object({
    id: z.union([z.number(), z.string()]),
    name: z.string(),
  })
)

/** Respuesta de endpoint de autores. */
export const authorsResponseSchema = z.object({
  authors: authorsSchema,
})

/** Esquema de detalle completo de libro. */
export const bookSchema = z.object({
  id: z.number(),
  title: z.string().default('Sin título'),
  subtitle: z.string().nullable().optional(),
  image: z.string().nullable().optional(),
  identifiers: identifiersSchema,
  authors: authorsSchema,
  publish_date: z.number().nullable().optional(),
  number_of_pages: z.number().nullable().optional(),
  description: z.string().nullable().optional(),
  rating: ratingSchema.nullable().optional(),
})

/** Esquema de libro resumido en resultados de búsqueda. */
export const searchBookSchema = z.object({
  id: z.number(),
  title: z.string().default('Sin título'),
  subtitle: z.string().nullable().optional(),
  image: z.string().nullable().optional(),
  authors: authorsSchema,
  genres: genresSchema.optional(),
  rating: ratingSchema.nullable().optional(),
})

/** Respuesta de búsqueda paginada de libros. */
export const searchBooksResponseSchema = z.object({
  available: z.number(),
  number: z.number(),
  offset: z.number(),
  books: z.array(z.array(searchBookSchema)),
})

/** Esquema de libro similar en recomendaciones. */
export const similarBookSchema = z.object({
  id: z.number(),
  title: z.string().default('Sin título'),
  subtitle: z.string().nullable().optional(),
  image: z.string().nullable().optional(),
})

/** Respuesta de endpoint de libros similares. */
export const similarBooksResponseSchema = z.object({
  similar_books: z.array(similarBookSchema),
})

