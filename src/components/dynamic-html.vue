<template>
  <div
    v-html="rawHtml"
    class="html-container"
  ></div>
</template>

<script setup lang="ts">
import DOMPurify from 'dompurify'

const props = defineProps<{
  html?: string
}>()

const rawHtml = computed(() => {
  return DOMPurify.sanitize(props.html || '')
})
</script>

<style scoped lang="less">
.html-container {
  font-size: 16px;
  // :deep(li) {
  //   padding-left: 16px;
  //   position: relative;
  //   &::before {
  //     content: '';
  //     position: absolute;
  //     top: 10px;
  //     left: 2px;
  //     display: block;
  //     width: 4px;
  //     height: 4px;
  //     background-color: #333;
  //     border-radius: 50%;
  //   }
  // }
}
</style>
