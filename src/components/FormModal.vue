<template>
  <dialog id="diary_form" class="modal modal-open">
    <div class="modal-box">
      <h2 class="font-semibold">Add Your Diary</h2>
      <div v-if="message" role="alert" class="alert alert-error">
        <span>{{ message }}</span>
      </div>
      <form @submit.prevent="handleSubmit">
        <fieldset class="fieldset">
          <legend class="fieldset-legend">Please enter your title:</legend>
          <input
            type="text"
            class="input w-full"
            placeholder="Type title"
            v-model="formData.title"
          />
        </fieldset>
        <fieldset class="fieldset">
          <legend class="fieldset-legend">Please enter you thoughts</legend>
          <QuillEditor
            theme="snow"
            content-type="html"
            v-model:content="formData.content"
            :key="editorKey"
          />
        </fieldset>
        <fieldset class="fieldset">
          <legend class="fieldset-legend">Please enter your mood:</legend>
          <label class="input w-full">
            <input type="text" placeholder="#happy, #sad" v-model="formData.mood" />
          </label>
        </fieldset>
        <div class="flex justify-end gap-3 mt-3">
          <button class="btn" @click="handleCloseModal">Close</button>
          <button class="btn" type="submit">Submit</button>
        </div>
      </form>
    </div>
  </dialog>
</template>

<script setup>
import { useDiariesStore } from '@/stores/diary'
import { useUiStore } from '@/stores/uistore'
import { QuillEditor } from '@vueup/vue-quill'
import { nextTick, ref, watch } from 'vue'
const { handleCloseModal } = useUiStore()
const { createDiary } = useDiariesStore()
const editorKey = ref(0)

const formData = ref({
  title: '',
  content: '',
  mood: '',
})
const message = ref(null)

// vue lifecycle hooks
watch(
  // watch source
  formData,
  () => {
    message.value = null
  },
  // options
  {
    deep: true,
  },
)

// user defined functions
function reset() {
  formData.value = {
    title: '',
    content: '',
    mood: '',
  }
  editorKey.value++
}
function handleSubmit() {
  // validate
  // checking if form data is empty
  if (!formData.value.title || !formData.value.content || !formData.value.mood) {
    message.value = 'All fields are required'
    return
  }
  // save
  createDiary(formData.value)

  // reset
  handleCloseModal()
  nextTick(() => {
    reset()
  })
}
</script>
