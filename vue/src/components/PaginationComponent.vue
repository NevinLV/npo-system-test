<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  currentPage: number
  totalPages: number
  disabled?: boolean
}>()

defineEmits<{
  'page-change': [page: number]
}>()

const visiblePages = computed(() => {
  const pages: (number | null)[] = []

  for (let i = 1; i <= props.totalPages; i++) {
    if (
        i === 1 ||
        i === props.totalPages ||
        (i >= props.currentPage - 2 && i <= props.currentPage + 2)
    ) {
      pages.push(i)
    } else if (pages[pages.length - 1] !== null) {
      pages.push(null)
    }
  }

  return pages
})
</script>

<template lang="pug">
  .pagination(v-if="totalPages > 1")
    button.btn(
      :disabled="currentPage === 1 || disabled"
      @click="$emit('page-change', currentPage - 1)"
    ) ←

    .page-numbers
      template(v-for="page in visiblePages" :key="page")
        button.page-btn(
          v-if="page"
          :class="{ active: page === currentPage }"
          :disabled="disabled"
          @click="$emit('page-change', page)"
        ) {{ page }}
        span.ellipsis(v-else) ...

    button.btn(
      :disabled="currentPage === totalPages || disabled"
      @click="$emit('page-change', currentPage + 1)"
    )  →
</template>

<style scoped>
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
  margin-top: 20px;
}

.page-numbers {
  display: flex;
  gap: 0.25rem;
}

.ellipsis {
  display: flex;
  align-items: center;
  padding: 0 0.5rem;
  color: #888;
}
</style>