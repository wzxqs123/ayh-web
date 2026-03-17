<template>
  <Space
    direction="vertical"
    :size="20"
    fill
  >
    <div
      class="rounded-[12px] bg-[#fff] flex hover:shadow-lg border border-[#E2E3E5] gap-[30px] cursor-pointer"
      v-for="item in props.data"
      :key="item.propertyInfo?.propertyId"
      @click="handleDetail(item)"
    >
      <div class="shrink-0 basis-[300px] h-[240px] rounded-[12px_0_0_12px] overflow-hidden">
        <Image
          :src="item.propertyInfo?.image?.links?.['350px'].href || 'https://hx-mp-res.hitrips.cn/ayh-web/img-empty.png'"
          fit="cover"
          height="100%"
          width="100%"
          :preview="false"
        >
          <template #loader>
            <!-- <img
              width="300"
              height="240"
              mode="scaleToFill"
              src="https://hx-mp-res.hitrips.cn/ayh-web/img-preview.png"
              style="filter: blur(5px)"
            /> -->
            <div class="loader-animate"></div>
          </template>
        </Image>
      </div>
      <div class="flex-auto w-0 py-[24px] pr-[24px] flex items-stretch">
        <div class="flex-auto">
          <div class="flex items-center mb-[10px] gap-[12px]">
            <div class="text-[20px] font-bold leading-[28px]">
              {{ item.propertyInfo?.name }}
            </div>
            <div
              class="shrink-0"
              v-if="item.propertyInfo?.starRating"
            >
              <Rate
                class="text-[16px]"
                :model-value="Number(item.propertyInfo?.starRating)"
                allow-half
                readonly
              ></Rate>
            </div>
          </div>
          <div
            class="flex items-end gap-[4px] mb-[14px]"
            v-if="item.propertyInfo?.rating"
          >
            <div class="relative flex items-baseline text-[#101D36] shrink-0">
              <div class="relative z-20 text-[20px] font-bold">{{ item.propertyInfo?.rating }}</div>
              <div class="relative z-20 ml-[3px] text-[14px]">分</div>
              <div class="absolute bottom-[4px] right-0 left-0 h-[6px] rounded-[3px] score-bg"></div>
            </div>
            <!-- <div class="text-[16px] text-[#373D45]">好极了</div> -->
          </div>
          <div class="text-[16px] flex items-center gap-[10px]">
            {{ item.propertyInfo?.address }}
          </div>
        </div>
        <div class="shrink-0 self-end">
          <div class="text-[#FF4222] text-right">
            <span class="text-[16px]">CNY</span>
            <span class="text-[24px] font-bold">{{ typeof item.lowPrice === 'number' ? item.lowPrice : '-' }}</span>
            <span class="text-[16px]">起</span>
          </div>
          <div class="text-[14px] text-right">总价CNY{{ typeof item.totalPrice === 'number' ? item.totalPrice : '-' }}</div>
          <div class="text-[14px] text-[#757B82] text-right">(含税/费)</div>
        </div>
      </div>
    </div>
  </Space>
</template>

<script setup lang="ts">
import { Space, Image, Rate, Message } from '@arco-design/web-vue'
import { useRouter } from 'vue-router'
import { HotelVO } from '@/composable/hotel/hotel.d'
import { useSearch } from '@/store'
import dayjs from 'dayjs'

const searchStore = useSearch()
const router = useRouter()
const props = defineProps<{
  data: HotelVO[]
}>()

const handleDetail = (record: HotelVO) => {
  const locationStartTime = searchStore.cacheSearchInfo?.startTime

  // 缓存的日期在今天之前
  if (locationStartTime && dayjs(locationStartTime).isBefore(dayjs().format('YYYY-MM-DD'))) {
    Message.info('以为您切换至最新日期')
    setTimeout(() => {
      window.location.reload()
    }, 300)
  } else {
    const routeUrl = router.resolve({
      path: '/hotel/hotel-detail',
      query: {
        id: record.propertyInfo!.propertyId,
        searchInfo: JSON.stringify(searchStore.cacheSearchInfo),
      },
    })
    window.open(routeUrl.href, '_blank')
  }
}
</script>

<style scoped lang="less">
.score-bg {
  background: linear-gradient(270deg, #4c81eb 0%, rgba(76, 129, 235, 0.37) 100%);
}
</style>
