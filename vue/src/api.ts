import axios from "axios";
import type {SearchFilters} from "./types.ts";

export async function getProducts(
    filters?: SearchFilters,
    current_page?: number,
){
    const data = await axios.get("https://127.0.0.1:8000/api/products",{
        params: {
            query: filters?.query,
            sort: filters?.sortBy,
            category: filters?.category,
            price__gte: filters?.minPrice,
            price__lte: filters?.maxPrice,
            page: current_page,
        }
    });

    return data.data;
}