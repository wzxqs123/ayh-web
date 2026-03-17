import { ref } from 'vue'
import { defineStore } from 'pinia'
import { UserInfo } from '@/composable/account/info'
// import { useRouter } from 'vue-router'

// const router = useRouter()

export const useUserStore = defineStore('user', () => {
  const scrollTopNum = ref(0)
  const prevPageScrollTopNum = ref(0) // 上一页滚动条位置
  const isSetBackTop = ref(false)
  const navSelLogoned = ref('Hotel')
  const userDetails = ref<Partial<UserInfo>>({}) // 用户详情

  const setScrollTopNum = (num: number) => {
    scrollTopNum.value = num
  }
  const setPrevPageScrollTopNum = (num: number) => {
    prevPageScrollTopNum.value = num
  }
  const setNavSel = (sel: string) => {
    navSelLogoned.value = sel
  }
  const setUserDetails = (info: Partial<UserInfo>) => {
    userDetails.value = {
      ...userDetails.value,
      ...info,
    }
  }
  const updatedIsSetBackTop = (val: boolean) => {
    isSetBackTop.value = val
  }
  return {
    scrollTopNum,
    prevPageScrollTopNum,
    navSelLogoned,
    userDetails,
    isSetBackTop,
    setScrollTopNum,
    setNavSel,
    setUserDetails,
    updatedIsSetBackTop,
    setPrevPageScrollTopNum,
  }
})
