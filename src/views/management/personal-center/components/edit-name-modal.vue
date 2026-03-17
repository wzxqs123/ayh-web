<template>
  <Button
    type="text"
    @click="handleClick"
  >
    编辑
  </Button>
  <Modal
    v-model:visible="visible"
    @ok="handleOk"
    @cancel="handleCancel"
    title="修改昵称"
    :footer="false"
  >
    <Form
      :model="form"
      layout="vertical"
      ref="formRef"
    >
      <FormItem
        field="nickName"
        label="昵称"
        :rules="[{ required: true, message: '请输入姓名' }]"
        :validate-trigger="['change', 'input']"
      >
        <Input
          v-model="form.nickName"
          placeholder="请输入姓名"
          class="!w-[490px]"
        />
      </FormItem>
    </Form>
    <div class="text-right">
      <Space :size="8">
        <Button @click="handleCancel">取消</Button>
        <Button
          type="primary"
          @click="handleOk"
          :disabled="!form.nickName"
        >
          确定
        </Button>
      </Space>
    </div>
  </Modal>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Modal, Form, FormItem, Input, Button, Space, Message } from '@arco-design/web-vue'
import { useAccount } from '@/composable/account/use-account'
import { useUserStore } from '@/store/user'

const userStore = useUserStore()
const { updateUserInfo, getInfo } = useAccount()

const formRef = ref()
const visible = ref(false)
const form = reactive({
  nickName: userStore.userDetails?.ext?.userInfo?.nickName ?? '',
})

const handleClick = () => {
  visible.value = true
  form.nickName = userStore.userDetails?.ext?.userInfo?.nickName ?? ''
}

const handleCancel = () => {
  visible.value = false
}

const getUserInfo = () => {
  getInfo().then((res) => {
    userStore.setUserDetails(res.data)
  })
}

const handleOk = () => {
  formRef.value.validate().then((res: any) => {
    if (!res) {
      updateUserInfo({
        nickName: form.nickName,
      }).then((res) => {
        if (res.code == 200) {
          Message.success('操作成功')
          getUserInfo()
          handleCancel()
        }
      })
    }
  })
}
</script>
