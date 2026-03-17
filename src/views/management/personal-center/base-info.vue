<template>
  <div class="border border-[#E2E3E5] px-[24px] pt-[24px] pb-[30px] rounded-[12px]">
    <div class="text-[22px] flex items-center justify-between font-bold">
      <span> 基本信息 </span>
      <EditNameModal></EditNameModal>
    </div>
    <div class="mx-[1px] w-auto h-[1px] bg-[#E5E6EB] mt-[6px] mb-[12px]"></div>

    <div class="grid grid-cols-2 gap-[20px]">
      <div class="flex flex-col gap-[4px] text-[16px] py-[16px] px-[24px] bg-[#F5F5F5] rounded-[12px]">
        <span class="">姓名</span>
        <span class="font-bold">{{ userStore.userDetails?.ext?.userInfo?.nickName || '-' }}</span>
      </div>
    </div>

    <div class="text-[22px] font-bold mt-[24px]">账号信息</div>
    <div class="mx-[1px] w-auto h-[1px] bg-[#E5E6EB] mt-[6px] mb-[12px]"></div>

    <div class="grid grid-cols-2 gap-[20px]">
      <div class="flex items-center gap-[12px] text-[16px] py-[16px] px-[24px] bg-[#F5F5F5] rounded-[12px]">
        <img
          src="https://hx-mp-res.hitrips.cn/ayh-web/phone.png"
          mode="scaleToFill"
          class="w-[24px] shrink-0"
        />
        <div class="flex flex-col gap-[4px] text-[16px]">
          <span class="">手机号码</span>
          <span class="font-bold">{{ userStore.userDetails?.ext?.userInfo?.phone || '-' }}</span>
        </div>
      </div>

      <!-- <div class="flex items-center gap-[12px] text-[16px] py-[16px] px-[24px] bg-[#F5F5F5] rounded-[12px]">
        <img
          src="https://hx-mp-res.hitrips.cn/ayh-web/password.png"
          mode="scaleToFill"
          class="w-[24px] shrink-0"
        />
        <div class="flex flex-col gap-[4px] text-[16px] flex-auto">
          <span class="">密码</span>
          <span class="font-bold">**************</span>
        </div>
        <Button
          class="shrink-0"
          type="text"
          @click="goUpdatePwd"
        >
          去修改
        </Button>
      </div> -->
    </div>
  </div>
</template>
<script lang="ts" setup>
import { Button } from '@arco-design/web-vue'
import { useUserStore } from '@/store/user'
import EditNameModal from './components/edit-name-modal.vue'

const userStore = useUserStore()

import useAuth from '@/auth/use-auth'

const { updatePwd } = useAuth()

//跳转修改密码
const goUpdatePwd = () => {
  updatePwd(userStore.userDetails?.ext?.userInfo?.phone)
}
</script>
<style lang="less" scoped>
:deep(.arco-form-item-label-required-symbol) {
  display: none;
}
:deep(.arco-input-wrapper) {
  border-radius: 6px;
  border: 1px solid #d3d9e0;
  background: #fff;
  padding: 6px 14px;
}
.demo-arrow {
  background: rgba(0, 0, 0, 0.6);
  box-shadow: 0px 5px 30px -12px rgba(71, 71, 71, 0.1);
  border-radius: 10px 10px 10px 10px;
  padding: 13px 16px;
  color: #fff;
}
:deep(.custom-btn) {
  &.arco-btn-outline.arco-btn-status-warning {
    color: #ff5d15;
    border-color: #ff5d15;
  }
}
</style>
