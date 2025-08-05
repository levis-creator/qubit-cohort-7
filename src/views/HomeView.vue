<script setup>
import TheWelcome from '../components/TheWelcome.vue'
import { Pen } from 'lucide-vue-next'
import { useDiariesStore } from '@/stores/diary'
import { onMounted, watch } from 'vue'
import { useUiStore } from '@/stores/uistore'
import FormModal from '@/components/FormModal.vue'
import { storeToRefs } from 'pinia'
import EntryItem from '@/components/EntryItem.vue'
// defining the store for use
const diaryStore = useDiariesStore()
// destructuring function
const { getDiaries } = diaryStore
// destructuring reactive variables
const { diaries } = storeToRefs(diaryStore)
// define the store
const uiStore = useUiStore()
// destructuring reactive variables
const { openAddModal } = storeToRefs(uiStore)
//destucturing methods
const { handleOpenAddModal } = uiStore

onMounted(() => {
  getDiaries()
})
watch(openAddModal, (isOpen) => {
  if (!isOpen) {
    getDiaries()
  }
})
</script>

<template>
  <div>
    <FormModal v-if="openAddModal" />
    <!-- floating button -->
    <div class="absolute z-50 right-6 bottom-10">
      <button @click="handleOpenAddModal" class="btn btn-circle bg-blue-600 text-white shadow-2xl">
        <Pen />
      </button>
    </div>
    <ul class="list bg-base-100 rounded-box">
      <li class="p-4 pb-2 text-xs opacity-60 tracking-wide">Most played songs this week</li>
      <li v-for="(diary, i) in diaries" :key="i">
        <EntryItem :data="diary" />
      </li>
    </ul>
  </div>
</template>
