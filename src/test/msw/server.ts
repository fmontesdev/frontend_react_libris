import { http, HttpResponse } from 'msw'
import { setupServer } from 'msw/node'

export const server = setupServer(
  http.get('https://api.bigbookapi.com/search-books', ({ request }) => {
    const apiKey = new URL(request.url).searchParams.get('api-key')

    if (!apiKey) {
      return HttpResponse.json({ message: 'missing api key' }, { status: 401 })
    }

    return HttpResponse.json({
      available: 1,
      number: 1,
      offset: 0,
      books: [
        [
          {
            id: 1,
            title: 'Dune',
            image: 'https://cdn.example.com/dune.jpg',
            authors: [{ id: 10, name: 'Frank Herbert' }],
            genres: ['science-fiction'],
            rating: { average: 0.95 },
          },
        ],
      ],
    })
  }),
  http.get('https://api.bigbookapi.com/search-authors', ({ request }) => {
    const apiKey = new URL(request.url).searchParams.get('api-key')

    if (!apiKey) {
      return HttpResponse.json({ message: 'missing api key' }, { status: 401 })
    }

    return HttpResponse.json({
      authors: [
        { id: 10, name: 'Frank Herbert' },
        { id: 11, name: 'Brian Herbert' },
      ],
    })
  }),
  http.get('https://api.bigbookapi.com/:id', ({ params }) => {
    if (params.id === '500') {
      return HttpResponse.json({ message: 'server error' }, { status: 500 })
    }

    return HttpResponse.json({
      id: Number(params.id),
      title: 'Dune',
      image: 'https://cdn.example.com/dune.jpg',
      identifiers: {
        open_library_id: 'OL123W',
        isbn_10: '1234567890',
        isbn_13: '1234567890123',
      },
      authors: [{ id: 10, name: 'Frank Herbert' }],
      publish_date: 1965,
      number_of_pages: 412,
      description: 'Classic science fiction',
      rating: { average: 0.95 },
    })
  }),
  http.get('https://api.bigbookapi.com/:id/similar', () => {
    return HttpResponse.json({
      similar_books: [
        {
          id: 2,
          title: 'Children of Dune',
          image: 'https://cdn.example.com/children-of-dune.jpg',
        },
      ],
    })
  }),
)
