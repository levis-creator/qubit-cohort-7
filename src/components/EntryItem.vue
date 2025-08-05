<script setup>
const { data } = defineProps(['data'])
</script>
<template>
  <div class="list-row shadow-sm">
    <div class="size-10 rounded-box">
      <img
        class="size-10 rounded-box"
        src="https://img.daisyui.com/images/profile/demo/1@94.webp"
      />
    </div>
    <div>
      <div>{{ data.title }}</div>
      <div class="text-xs uppercase font-semibold opacity-60">Remaining Reason</div>
    </div>
    <p class="list-col-wrap text-xs">
      {{ data.content }}
    </p>
  </div>
</template>
