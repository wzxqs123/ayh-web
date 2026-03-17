<template>
  <LayoutHeader class="header">
    <div class="mx-auto w-[1440px] h-[70px] flex items-center justify-between">
      <img
        class="h-[28px] cursor-pointer shrink-0"
        src="https://hx-mp-res.hitrips.cn/ayh-web/logo.png"
        alt="logo"
        @click="goHome"
      />
      <Space>
        <template #split>
          <Divider
            direction="vertical"
            :margin="24"
          />
        </template>
        <Space :size="24">
          <div
            :class="['path-item', currentRoute === '/' ? 'text-[rgb(var(--arcoblue-6))]' : '']"
            @click="goHome"
          >
            酒店
          </div>
          <div
            :class="['path-item', currentRoute === '/personal-center/order-center' ? 'text-[rgb(var(--arcoblue-6))]' : '']"
            @click="goOrderCenter"
          >
            订单中心
          </div>
        </Space>

        <Popover content-class="rounded-[10px] px-[0] py-[10px]">
          <div class="flex items-center cursor-pointer">
            <div class="text-[16px] leading-[22px]">
              {{ userStore.userDetails?.ext?.userInfo?.nickName || '-' }}
            </div>
            <IconDown
              :size="16"
              class="text-[#999A9F]"
            />
          </div>
          <template #content>
            <div
              class="w-[104px] h-[32px] mb-[2px] leading-[32px] text-center text-[#2F2F2F] text-[16px] cursor-pointer hover:bg-[#F3F4F8] last:mb-[0]"
              @click="onPersonalCenter"
            >
              个人中心
            </div>
            <div
              class="w-[104px] h-[32px] mb-[2px] leading-[32px] text-center text-[#2F2F2F] text-[16px] cursor-pointer hover:bg-[#F3F4F8] last:mb-[0]"
              @click="logout"
            >
              退出登录
            </div>
          </template>
        </Popover>
      </Space>
    </div>
  </LayoutHeader>
  <LogoutModal ref="logoutModalRef"></LogoutModal>
</template>
<script setup lang="ts">
import { watch, ref } from 'vue'
import { LayoutHeader, Popover, Space, Divider } from '@arco-design/web-vue'
import { IconDown } from '@arco-design/web-vue/es/icon'
import { useUserStore } from '@/store/user'
import { useRoute, useRouter } from 'vue-router'
import { useAccount } from '@/composable/account/use-account'
import LogoutModal from '@/components/logout-modal/index.vue'
import authStore from '@/auth/auth-store'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()
const { getInfo } = useAccount()

const logoutModalRef = ref()

const logout = () => {
  logoutModalRef.value.openVisible()
}

const goHome = () => {
  router.push('/')
}

const onPersonalCenter = () => {
  router.push('/personal-center/base-info')
}

const goOrderCenter = () => {
  router.push('/personal-center/order-center')
}

const getUserInfo = () => {
  getInfo().then((res) => {
    userStore.setUserDetails(res.data)
  })
}

watch(
  () => authStore.value.token,
  (val) => {
    if (val) {
      getUserInfo()
    }
  },
  { immediate: true }
)

const currentRoute = ref('')
watch(
  () => route.fullPath,
  (val) => {
    currentRoute.value = val
  },
  {
    immediate: true,
  }
)
</script>
<style scoped lang="less">
.header {
  position: fixed;
  z-index: 99;
  top: 0;
  left: 0;
  right: 0;
  box-sizing: border-box;
  height: 72px;
  background-color: #fff;
  box-shadow: 0px 1px 16px 0px rgba(0, 0, 0, 0.1);
  border: 1px solid #e2e3e5;
  box-sizing: border-box;
  .path-item {
    cursor: pointer;
    &:hover {
      color: rgb(var(--arcoblue-6));
    }
  }
}
</style>
