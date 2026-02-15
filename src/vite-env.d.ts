/// <reference types="vite/client" />
/// <reference types="vitest" />

interface ImportMetaEnv {
	readonly VITE_BIG_BOOK_API_BASE_URL?: string
	readonly VITE_BIG_BOOK_API_KEY?: string
	readonly VITE_BIG_BOOK_API_TIMEOUT_MS?: string
}

interface ImportMeta {
	readonly env: ImportMetaEnv
}
