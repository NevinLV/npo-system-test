<script setup lang="ts">
defineProps<{
  query: string
  sort: string
  category: string
  minPrice: number
  maxPrice: number
  categories: Map<string, string>
}>()

defineEmits<{
  'update:query': [value: string],
  'update:sort': [value: string],
  'update:category': [value: string],
  'update:minPrice': [value: number],
  'update:maxPrice': [value: number],
  'search': []
}>()
</script>

<template lang="pug">
  .search-row
    input.search-input(
      placeholder="Введите название товара..."
      :value="query"
      @input="$emit('update:query', $event.target.value)"
      )
    button(@click="$emit('search')") Поиск
  .search-row
    .input-group
      label Сортировка:
      select(
        :value="sort"
        @change="$emit('update:sort', $event.target.value)"
      )
        option(value="") По умолчанию
        option(value="price") По возрастанию цены
        option(value="-price") По убыванию цены
    .input-group
      label Категория:
      select(
        :value="category"
        @change="$emit('update:category', $event.target.value)"
      )
        option(
          v-for="category_key of categories.keys()"
          :value="category_key"
          ) {{ categories.get(category_key) }}
    .input-group
      label Цена:
      div
        input(
          placeholder="От"
          style="margin-right: 5px",
          type="number",
          :value="minPrice"
          @input="$emit('update:minPrice', Number.parseInt($event.target.value))"
          min="0"
        )
        input(
          placeholder="До",
          type="number",
          :value="maxPrice"
          @input="$emit('update:maxPrice', Number.parseInt($event.target.value))"
        )

</template>

<style scoped>
.search-input{
  width: 100%;
  height: 40px;
  border-radius: 40px;
  border-style: hidden;
  padding: 0 15px;
}
input{
  height: 40px;
  border-radius: 40px;
  border-style: hidden;
  padding: 0 15px;
}

input:focus-visible{
  border-style: hidden;
  outline: none;
}

select{
  width: 200px;
  height: 40px;
  border-radius: 40px;
  border-style: hidden;
  padding: 0 15px;
}

select:focus-visible{
  border-style: hidden;
  outline: none;
}

.search-row{
  margin-bottom: 20px;
  display: flex;
  gap: 1rem;
}

.input-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.input-group label {
  font-size: 12px;
}
</style>