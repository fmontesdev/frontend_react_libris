const genreImageModules = import.meta.glob('../assets/images/genres/*.png', {
  eager: true,
  import: 'default',
}) as Record<`../assets/images/genres/${string}.png`, string>

/**
 * Resuelve la URL de imagen estática asociada a un género.
 *
 * @param genreId Identificador del género.
 * @returns Ruta pública del asset correspondiente.
 */
export const getGenreImage = (genreId: string): string => {
  return genreImageModules[`../assets/images/genres/${genreId}.png`]
}
