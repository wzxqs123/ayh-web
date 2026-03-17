<template>
  <a @click="handleClick"> 可选 > </a>

  <Modal
    v-model:visible="visible"
    @cancel="handleCancel"
    title="床型要求（可选）"
    :footer="false"
    title-align="start"
  >
    <div class="text-[#757B82] mb-[14px]">无法保证满足床型要求，请联系酒店进行确认</div>
    <Form
      :model="form"
      ref="formRef"
      auto-label-width
      layout="vertical"
    >
      <FormItem
        label="床型选择"
        field="bedGroupId"
        :rules="[{ required: true, message: '请选择床型' }]"
      >
        <Select
          v-model="form.bedGroupId"
          placeholder="请选择床型"
          :options="props.options"
        ></Select>
      </FormItem>
    </Form>
    <Button
      type="primary"
      long
      size="large"
      class="rounded-[12px] h-[48px] mt-[14px]"
      @click="handleSave"
      :disabled="!form.bedGroupId"
    >
      保存并关闭
    </Button>
  </Modal>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Modal, Form, FormItem, Select, Button } from '@arco-design/web-vue'

const props = defineProps<{
  options: { label?: string; value?: string }[]
  id?: string
}>()

const emit = defineEmits<{
  (e: 'save', value: string): void
}>()

const visible = ref(false)
const form = ref({
  bedGroupId: props.id,
})
const formRef = ref()

const handleClick = () => {
  visible.value = true
}

const handleCancel = () => {
  visible.value = false
}
const handleSave = () => {
  formRef.value.validate().then((res: any) => {
    if (!res) {
      emit('save', form.value.bedGroupId!)
      handleCancel()
    }
  })
}
</script>
