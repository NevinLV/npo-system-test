<script setup lang="ts">
import {type SearchResult} from "../types.ts"

defineProps<{
  results: SearchResult | null
}>()
</script>

<template lang="pug">
  .card(v-if="results !== null" v-for="item of results.items")
    .title {{item.id}}. {{item.name}}
    .description {{item.description}}
    .price {{item.price}} ₽
</template>

<style scoped>
.card{
  text-align: left;
  padding: 10px 20px;
  border-radius: 10px;
  transition: 100ms;
  cursor: pointer;
}
.card:hover{
  background-color: #1e1e1e;
}
.title{
  font-size: 20px;
}
.description{
  color: #b3b3b3;
}
.price{
  color: #ffd812;
}
</style>