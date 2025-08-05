import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUiStore = defineStore('ui', () => {
  const openAddModal = ref(false)
  const openRemoveModal = ref(false)

  function handleOpenAddModal() {
    openAddModal.value = true
  }
  function handleOpenRemoveModal() {
    openRemoveModal.value = true
  }
  function handleCloseModal() {
    openAddModal.value = false
    openRemoveModal.value = false
  }
  return {
    openAddModal,
    openRemoveModal,
    handleOpenAddModal,
    handleOpenRemoveModal,
    handleCloseModal,
  }
})
