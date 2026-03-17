<template>
  <div
    class="w-[1440px] mx-auto bg-[#fff]"
    style="min-height: calc(100vh - 332px)"
  >
    <div class="pt-[94px] pb-[20px]">
      <div class="max-w-[1440px] mx-auto">
        <Search
          v-if="useStore.scrollTopNum < 300"
          @search="handleSearch"
        ></Search>
        <div
          class="h-[132px]"
          v-else
        ></div>
      </div>
    </div>
    <div class="pb-[30px]">
      <!-- 搜索酒店 -->

      <div v-if="dataList?.length > 0">
        <HotelItem :data="dataList"></HotelItem>
        <div
          class="border border-[#E2E3E5] mx-auto w-[95px] h-[36px] leading-[36px] text-center bg-[#fff] rounded-full text-[16px] mt-[30px] cursor-pointer text-[rgb(var(--arcoblue-6))]"
          @click="loadMore"
          v-show="!loading && hasMore"
        >
          查看更多
        </div>
      </div>
      <div v-if="!loading && dataList?.length === 0">
        <div class="text-center">
          <img
            src="https://hx-mp-res.hitrips.cn/ayh-web/list-empty.png"
            alt=""
            class="mx-auto w-[204px]"
          />
          <div class="text-[#767675] text-[20px] my-[28px]">抱歉，暂无相关酒店，请修改条件再次搜索吧</div>
        </div>
      </div>

      <div
        v-if="loading"
        class="flex items-center justify-center pt-[50px]"
      >
        <Spin dot></Spin>
      </div>
    </div>
    <div
      class="fixed top-[72px] left-0 right-0 pt-[20px] h-[128px] bg-[#fff] z-50"
      v-if="useStore.scrollTopNum >= 300"
    >
      <div class="max-w-[1440px] mx-auto">
        <Search
          @search="handleSearch"
          simple-style
        ></Search>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Message, Spin } from '@arco-design/web-vue'
import Search from '@/components/search/index.vue'
import { ref } from 'vue'
import { useUserStore, useSearch } from '@/store'
import HotelItem from './components/hotel-item.vue'
import { useHotel } from '@/composable/hotel/hotel'
import { CustomerRoomList, HotelVO } from '@/composable/hotel/hotel.d'
import dayjs from 'dayjs'
import { WEEK_TEXT_MAP } from '@/composable/constant'

const useStore = useUserStore()
const searchStore = useSearch()
const { getHotelSearch } = useHotel()

const loading = ref(false)
const hasMore = ref(false)
const dataList = ref<HotelVO[]>([])
const cursor = ref(null)

const handleSearch = () => {
  dataList.value = []
  cursor.value = null
  hasMore.value = false
  getList(true)
  useStore.updatedIsSetBackTop(true)
}

const getList = (init: boolean = false) => {
  const locationStartTime = searchStore.cacheSearchInfo?.startTime

  // 缓存的日期在今天之前
  if (locationStartTime && dayjs(locationStartTime).isBefore(dayjs().format('YYYY-MM-DD'))) {
    Message.info('以为您切换至最新日期')
    setTimeout(() => {
      window.location.reload()
    }, 300)
  } else {
    loading.value = true
    getHotelSearch({
      cursor: cursor.value,
      pageSize: 20,
      startDate: searchStore.cacheSearchInfo.startTime,
      endDate: searchStore.cacheSearchInfo.endTime,
      regionName: searchStore.cacheSearchInfo.regionName || '',
      regionCode: searchStore.cacheSearchInfo.regionCode || '',
      saleScenarioPackage: searchStore.cacheSearchInfo.saleScenarioPackage as number,
      customerRoomList: searchStore.cacheSearchInfo.customerRoomList as CustomerRoomList[],
    })
      .then((res) => {
        const dataRecord = res.data?.records || []
        hasMore.value = res.data.hasMore
        cursor.value = res.data.cursor

        if (init) {
          dataList.value = dataRecord
        } else {
          dataList.value.push(...dataRecord)
        }
      })
      .finally(() => {
        loading.value = false
      })
  }
}

const loadMore = () => {
  getList()
}

onMounted(() => {
  const locationStartTime = searchStore.cacheSearchInfo?.startTime

  // 缓存的日期在今天之前需要更新开始和结束日期为今天到明天
  if (locationStartTime && dayjs(locationStartTime).isBefore(dayjs().format('YYYY-MM-DD'))) {
    const startTime = dayjs().format('YYYY-MM-DD')
    const endTime = dayjs().add(1, 'day').format('YYYY-MM-DD')
    searchStore.setCacheSearchInfo({
      startTime,
      endTime,
      startTimeStr: dayjs(startTime).format('MM月DD日') + `(${WEEK_TEXT_MAP[dayjs(startTime).day()]})`,
      endTimeStr: dayjs(endTime).format('MM月DD日') + `(${WEEK_TEXT_MAP[dayjs(endTime).day()]})`,
    })
  }

  searchStore.searchInfo = searchStore.cacheSearchInfo
  getList(true)
})
</script>

<style scoped lang="less"></style>
