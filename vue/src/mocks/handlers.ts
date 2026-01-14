import { http, HttpResponse } from 'msw'
import {type SearchResult, type Product, type ProductCategory} from '../types.ts'
import { faker } from '@faker-js/faker'

/**
 * Генерация товара
 * @param id
 */
function generateProduct(id: number): Product {
    return {
        id,
        name: faker.commerce.productName(),
        description: faker.commerce.productDescription(),
        price: faker.number.float({
            min: 100,
            max: 50000,
            fractionDigits: 2
        }),
        category: faker.helpers.arrayElement(categories),
    }
}

const categories: ProductCategory[] = [
    'electronics',
    'books',
    'clothing',
    'home',
    'sports',
    'beauty',
    'toys',
    'automotive',
    'food',
    'health'
]

const products: Product[] = [...Array(1000)].map((_, index) => generateProduct(index + 1))


export const handlers = [
    http.get<never, undefined, SearchResult>('https://127.0.0.1:8000/api/products', ({ request }) => {
        const url = new URL(request.url)

        const query = url.searchParams.get('query') || undefined
        const sort = url.searchParams.get('sort') || undefined
        const category = url.searchParams.get('category') || undefined
        const str_price__gte = url.searchParams.get('price__gte') || undefined
        const str_price__lte = url.searchParams.get('price__lte') || undefined
        const str_page = url.searchParams.get('page') || '1'

        const page = Number.parseInt(str_page)
        const price__gte = str_price__gte !== undefined ? Number.parseInt(str_price__gte) : undefined
        const price__lte = str_price__lte !== undefined ? Number.parseInt(str_price__lte) : undefined

        let filtered = products.filter(product => {
            if (query && !product.name.toLowerCase().includes(query.toLowerCase()) &&
                !product.description.toLowerCase().includes(query.toLowerCase())) {
                return false
            }

            if (category && product.category !== category) {
                return false
            }

            if (price__gte && product.price < price__gte) {
                return false
            }

            if (price__lte && product.price > price__lte) {
                return false
            }

            return true
        })

        if (sort) {
            const sorters = {
                'price': (a: Product, b: Product) => a.price - b.price,
                '-price': (a: Product, b: Product) => b.price - a.price,
            }

            const sorter = sorters[sort as keyof typeof sorters]
            if (sorter) filtered.sort(sorter)
        }

        const result = {
            items: filtered.slice((page - 1) * 10, page * 10),
            page: 1,
            totalPages: Math.ceil(filtered.length / 10),
        }

        return HttpResponse.json(result)
    }),
]
