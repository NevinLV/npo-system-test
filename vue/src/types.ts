export type ProductCategory =
    | ''
    | 'electronics'
    | 'books'
    | 'clothing'
    | 'home'
    | 'sports'
    | 'beauty'
    | 'toys'
    | 'automotive'
    | 'food'
    | 'health'

export interface SearchFilters {
    query: string
    category: ProductCategory
    minPrice: number | null
    maxPrice: number | null
    sortBy: 'price' | '-price' | ''
}

export interface Product {
    id: number
    name: string
    description: string
    price: number
    category: ProductCategory
}

export interface SearchResult {
    items: Product[]
    page: number
    totalPages: number
}