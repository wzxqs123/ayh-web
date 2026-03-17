<template>
  <Tabs
    :active-key="props.modelValue"
    @change="(value)=>handleChange(value as string)"
  >
    <TabPane
      v-for="item in props.category"
      :key="item.id"
      :title="item.name"
    ></TabPane>
  </Tabs>
</template>

<script setup lang="ts">
import { Tabs, TabPane } from '@arco-design/web-vue'

const props = defineProps<{
  modelValue: string
  category: { name: string; id: string }[]
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
  (e: 'onTapChange'): void
}>()

const handleChange = (value: string) => {
  const element = document.getElementById(value)
  if (element) {
    element.scrollIntoView({
      behavior: 'smooth',
    })
  }
  emit('update:modelValue', value)
  emit('onTapChange')
}
</script>
<style lang="less" scoped>
:deep(.arco-tabs-tab-title) {
  font-size: 16px;
}
:deep(.arco-tabs-tab-active) {
  .arco-tabs-tab-title {
    font-weight: bold;
  }
}
</style>
