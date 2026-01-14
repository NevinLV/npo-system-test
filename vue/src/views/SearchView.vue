<script setup lang="ts">
import SearchForm from'../components/SearchForm.vue';
import ListComponent from '../components/ListComponent.vue';
import PaginationComponent from '../components/PaginationComponent.vue'
import type {ProductCategory, SearchFilters, SearchResult} from "../types.ts";
import {onMounted, reactive, ref} from 'vue'
import {getProducts} from "../api.ts";
import {useRoute, useRouter} from "vue-router";

const route = useRoute()
const router = useRouter()

const result = ref<SearchResult | null>(null);
const page = ref<number>(1);

const categoriesMap = ref(new Map<string, string>([
  ['', 'Все'],
  ['electronics', 'Электроника'],
  ['books', 'Книги'],
  ['clothing', 'Одежда'],
  ['home', 'Дом и сад'],
  ['sports', 'Спорт'],
  ['beauty', 'Красота'],
  ['toys', 'Игрушки'],
  ['automotive', 'Автотовары'],
  ['food', 'Продукты питания'],
  ['health', 'Здоровье']
]))

const filters = reactive<SearchFilters>({
  query: '',
  category: '',
  minPrice: 0,
  maxPrice: 1000000,
  sortBy: '',
})

onMounted(async () => {
  parseUrlParams()
  await updateResult();
})

/**
 * Переход на другую страницу
 * @param value
 */
async function changePage(value: number) {
  page.value = value;
  await updateResult()
}

/**
 * Обновление результата
 */
async function updateResult() {
  updateUrl()
  result.value = await getProducts(filters, page.value);
}

/**
 * Установка фильтров по параметрам из URL
 */
function parseUrlParams(){
  const queryParams = route.query

  if (queryParams.query) filters.query = queryParams.query as string
  if (queryParams.category) filters.category = queryParams.category as ProductCategory
  if (queryParams.sortBy) filters.sortBy = queryParams.sortBy as "" | "price" | "-price"
  if (queryParams.minPrice) filters.minPrice = Number(queryParams.minPrice)
  if (queryParams.maxPrice) filters.maxPrice = Number(queryParams.maxPrice)
  if (queryParams.page) page.value = Number(queryParams.page)
}

/**
 * Обновление URL после применения фильтра
 */
function updateUrl(){
  const queryParams: Record<string, string> = {}

  if (filters.query) queryParams.query = filters.query
  if (filters.category) queryParams.category = filters.category
  if (filters.sortBy) queryParams.sortBy = filters.sortBy
  if (filters.minPrice !== null && filters.minPrice > 0) queryParams.minPrice = filters.minPrice.toString()
  if (filters.maxPrice !== null && filters.maxPrice < 1000000) queryParams.maxPrice = filters.maxPrice.toString()
  if (page.value > 1) queryParams.page = page.value.toString()

  router.replace({
    query: queryParams
  })
}
</script>

<script lang="ts">
export default {
  components: {
    SearchForm,
    ListComponent,
    PaginationComponent
  },
}
</script>

<template lang="pug">
  SearchForm(
    v-model:query="filters.query"
    v-model:sort="filters.sortBy"
    v-model:category="filters.category"
    v-model:minPrice="filters.minPrice"
    v-model:maxPrice="filters.maxPrice"
    :categories="categoriesMap"
    @search="updateResult"
  )
  ListComponent(:results="result")
  PaginationComponent(:currentPage="page", :totalPages="result !== null ? result.totalPages : 1", @page-change="changePage" )
</template>



