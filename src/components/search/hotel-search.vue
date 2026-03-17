<template>
  <Input
    placeholder="请输入"
    allow-clear
    :style="{
      width: '100%',
      padding: 0,
      border: 'none',
      backgroundColor: 'transparent',
    }"
    class="custom-input"
    @click.prevent.stop="handleInputClick"
    @input="handleInput"
    @blur="handleBlur"
    @clear="handleClear"
    v-model="inputKeyword"
  ></Input>

  <Trigger
    :popup-visible="searchStore.visible"
    position="bl"
    :popup-translate="[-60, 16]"
    :arrow-style="{
      width: '14px',
      height: '14px',
      boxShadow: '0 2px 8px 0 rgba(0, 0, 0, 0.15)',
    }"
    update-at-scroll
    :click-to-close="false"
    auto-fit-popup-min-width
  >
    <div></div>
    <template #content>
      <div class="bg-[#fff] w-[600px] h-[60vh] rounded-[16px] py-[12px] overflow-y-auto custom-trigger">
        <!-- 加载动画 -->
        <div
          class="h-full flex items-center justify-center"
          v-if="loading"
        >
          <Spin dot></Spin>
        </div>
        <template v-else>
          <!-- 列表数据 -->
          <div v-if="dataList.length > 0">
            <div class="mb-[8px] font-bold text-[14px] text-[#373D45] px-[24px]">查询结果</div>

            <div
              class="flex items-center gap-[12px] px-[24px] py-[12px] hover:bg-[rgb(239,244,253)] cursor-pointer"
              v-for="item in dataList"
              :key="item.regionCode"
              @click="handleClick(item)"
            >
              <img
                :src="getImg(item.regionsType)"
                alt=""
                class="w-[24px] shrink-0"
              />
              <div>
                <div class="text-[16px] font-[500] text-[#07080A]">{{ item.regionName }}</div>
                <div
                  class="text-[#373D45]"
                  v-if="item.superiorRegions"
                >
                  {{ item.superiorRegions }}
                </div>
              </div>
            </div>
          </div>
          <!-- 空数据 -->
          <div
            v-else
            class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          >
            <Empty>
              <template #image>
                <img
                  src="https://hx-mp-res.hitrips.cn/ayh-web/empty-search.png"
                  alt=""
                  class="mx-auto !h-[48px]"
                />
              </template>
              很抱歉，无相关的查询结果
            </Empty>
          </div>
        </template>
      </div>
    </template>
  </Trigger>
</template>

<script setup lang="ts">
import { Input, Trigger, Empty, Spin } from '@arco-design/web-vue'
import { ref } from 'vue'
import { useSearch, useUserStore } from '@/store'
import { useHotel } from '@/composable/hotel/hotel'
import { HotelRegionVO, RegionsType } from '@/composable/hotel/hotel.d'

const searchStore = useSearch()
const useStore = useUserStore()
const { getRegionsData } = useHotel()

watch(
  () => useStore.scrollTopNum,
  () => {
    searchStore.setVisible(false)
  }
)

const inputKeyword = ref(searchStore.searchInfo.superiorRegions)
const loading = ref(false)
const timer = ref()
const dataList = ref<HotelRegionVO[]>([])

const handleInputClick = () => {
  searchStore.closePeopleTrigger()
  if (inputKeyword.value) {
    searchStore.setVisible(true)
    if (dataList.value.length === 0) {
      loading.value = true
      handleInput()
    }
  }
}

const handleInput = () => {
  if (timer.value) {
    clearTimeout(timer.value)
    timer.value = null
  }
  timer.value = setTimeout(() => {
    loading.value = true
    dataList.value = []
    if (inputKeyword.value) {
      searchStore.setVisible(true)
      getRegionsData({
        name: inputKeyword.value,
      })
        .then((res) => {
          dataList.value = res.rows
        })
        .finally(() => {
          loading.value = false
        })
    } else {
      searchStore.setVisible(false)
    }
  }, 500)
}

const handleClick = (record: HotelRegionVO) => {
  searchStore.setVisible(false)
  inputKeyword.value = record.superiorRegions
  searchStore.setSearchInfo({
    regionName: record.regionName,
    superiorRegions: record.superiorRegions,
    regionCode: record.regionCode,
  })
}

const handleBlur = () => {
  inputKeyword.value = searchStore.searchInfo.superiorRegions || ''
}

const handleClear = () => {
  searchStore.setSearchInfo({
    regionName: '',
    superiorRegions: '',
    regionCode: '',
  })
  searchStore.setVisible(false)
}

const getImg = (type?: RegionsType) => {
  switch (type) {
    case RegionsType.Airport:
      return 'https://hx-mp-res.hitrips.cn/ayh-web/airport.png'
    case RegionsType.MetroStation:
      return 'https://hx-mp-res.hitrips.cn/ayh-web/metro-station.png'
    case RegionsType.TrainStation:
      return 'https://hx-mp-res.hitrips.cn/ayh-web/train-station.png'
    case RegionsType.BusStation:
      return 'https://hx-mp-res.hitrips.cn/ayh-web/bus-station.png'
    case RegionsType.PointOfInterest:
      return 'https://hx-mp-res.hitrips.cn/ayh-web/point-station.png'
    default:
      return 'https://hx-mp-res.hitrips.cn/ayh-web/position-station.png'
  }
}

onMounted(() => {
  inputKeyword.value = searchStore.searchInfo.superiorRegions || ''
})

watch(
  () => searchStore.searchInfo.superiorRegions,
  (value) => {
    inputKeyword.value = value
  }
)
</script>

<style scoped lang="less">
.custom-trigger {
  box-shadow: 0 2px 8px 0 rgba(0, 0, 0, 0.15);
}

.custom-input {
  :deep(.arco-input-size-medium) {
    padding: 0;
    font-size: 16px;
    color: #07080a;
    height: 22px;
    line-height: 22px;
  }
}
</style>
