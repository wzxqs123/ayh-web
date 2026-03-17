<template>
  <img
    src="https://hx-mp-res.hitrips.cn/ayh-web/info.png"
    width="16"
    alt=""
    class="cursor-pointer"
    @click="handleClick"
  />

  <Modal
    v-model:visible="visible"
    @cancel="handleCancel"
    :title="props.title || '费用说明'"
    :footer="false"
    title-align="start"
  >
    <div class="text-[#373D45] text-[16px]">
      <slot></slot>
    </div>
  </Modal>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Modal } from '@arco-design/web-vue'

const props = defineProps<{
  title?: string
}>()

const visible = ref(false)

const handleClick = () => {
  visible.value = true
}

const handleCancel = () => {
  visible.value = false
}
</script>
