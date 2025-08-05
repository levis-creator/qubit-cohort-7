import { db } from '@/config/firebase.config'
import { addDoc, collection, getDocs } from 'firebase/firestore'
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useDiariesStore = defineStore('diaries', () => {
  const diaries = ref([])
  const COLLECTION_NAME = 'Diaries'
  async function getDiaries() {
    const querySnapshot = await getDocs(collection(db, COLLECTION_NAME))
    const diaryList = []
    querySnapshot.forEach((doc) => {
      diaryList.push({
        id: doc.id,
        ...doc.data(),
      })
    })
    diaries.value = diaryList
  }
  async function getDiary(id) {}
  async function createDiary(data) {
    try {
      const dbData = await addDoc(collection(db, COLLECTION_NAME), data)
      console.log('Data added ', dbData.id)
      await getDiaries()
    } catch (error) {
      console.error('Document error: ', error)
    }
  }
  async function updateDiary(id, data) {}
  async function deleteDiary(id) {}
  return {
    diaries,
    getDiaries,
    getDiary,
    createDiary,
    updateDiary,
    deleteDiary,
  }
})
