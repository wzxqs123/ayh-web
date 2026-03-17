<template>
  <div class="border-[1px] border-[#E2E3E5] rounded-[12px] mt-[24px]">
    <div class="h-[60px] flex items-center px-[24px] box-border border-b-[1px] border-b-[E2E3E5] text-[20px]">备注信息</div>
    <div class="px-[24px] pt-[16px] pb-[20px]">
      <div>
        <div v-if="!markWriting">
          {{ markDesc }}
          <span
            v-if="!markDesc"
            class="text-[#999]"
          >
            选填
          </span>
        </div>
        <Textarea
          v-else
          v-model="mark"
          placeholder="请输入"
          allow-clear
          :max-length="1000"
          :auto-size="{
            minRows: 2,
          }"
        ></Textarea>
      </div>
      <div class="flex justify-end items-center gap-[10px] mt-[10px]">
        <Button
          type="outline"
          class="rounded-[4px]"
          @click="handleMarkStart"
          v-if="!markWriting"
        >
          编辑
        </Button>
        <template v-if="markWriting">
          <Button
            type="outline"
            class="rounded-[4px]"
            @click="handleCancel"
          >
            取消
          </Button>
          <Button
            type="primary"
            class="rounded-[4px]"
            @click="handleMarkSave"
          >
            保存
          </Button>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Button, Textarea } from '@arco-design/web-vue'

const props = defineProps<{
  remark?: string
}>()

const emit = defineEmits<{
  (e: 'save', value?: string): void
}>()

const mark = ref()
const markDesc = ref()
const markWriting = ref(false)

watch(
  () => props.remark,
  (val) => {
    markDesc.value = val
  },
  {
    immediate: true,
  }
)

const handleMarkStart = () => {
  markWriting.value = true
  mark.value = markDesc.value
}
const handleCancel = () => {
  markWriting.value = false
}
const handleMarkSave = () => {
  markDesc.value = mark.value
  handleCancel()
  emit('save', mark.value)
}
</script>
