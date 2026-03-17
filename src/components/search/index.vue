<template>
  <div
    class="flex flex-col justify-center gap-[12px]"
    :class="{ searchWrap: !props.simpleStyle }"
  >
    <div
      class="flex items-center justify-between"
      :style="{ padding: !props.simpleStyle ? '0 24px' : '0' }"
    >
      <div class="h-[56px] rounded-[12px] w-[370px] overflow-hidden px-[24px] py-[8px] flex items-center border border-[#B4B8BD] gap-[12px]">
        <img
          src="https://hx-mp-res.hitrips.cn/ayh-web/position.png"
          alt=""
          class="w-[24px] shrink-0"
        />
        <div class="flex-auto flex flex-col justify-between">
          <div class="text-[#373D45] text-[12px]">目的地</div>
          <HotelSearch></HotelSearch>
        </div>
      </div>

      <RangePicker
        v-model="dataTime"
        position="bottom"
        :disabled-date="(current: string | number | Date | dayjs.Dayjs | null | undefined, type: 'start' | 'end') => {

 return  dayjs(current).isBefore(dayjs().subtract(1, 'day')) || dayjs(current).isAfter(dayjs().add(1, 'year'))
          }"
      >
        <div class="flex items-center gap-[12px] px-[24px] py-[8px] h-[56px] border border-[#B4B8BD] rounded-[12px] w-[370px] cursor-pointer">
          <img
            src="https://hx-mp-res.hitrips.cn/ayh-web/date.png"
            alt=""
            class="w-[24px] shrink-0"
          />
          <div class="flex-auto flex flex-col justify-between">
            <div class="text-[#373D45] text-[12px]">日期</div>
            <div class="h-[22px] leading-[22px] text-[#07080A]">{{ searchStore.searchInfo?.startTimeStr }}-{{ searchStore.searchInfo?.endTimeStr }}</div>
          </div>
        </div>
      </RangePicker>
      <div class="h-[56px] rounded-[12px] w-[370px] overflow-hidden px-[24px] py-[8px] flex items-center border border-[#B4B8BD] gap-[12px]">
        <img
          src="https://hx-mp-res.hitrips.cn/ayh-web/people.png"
          alt=""
          class="w-[24px] shrink-0"
        />
        <div class="flex-auto flex flex-col justify-between">
          <div class="text-[#373D45] text-[12px]">旅客</div>
          <PeopleChoose
            :customerRoomList="searchStore.searchInfo.customerRoomList"
            @save="handlePeopleSave"
          ></PeopleChoose>
        </div>
      </div>
      <div
        class="h-[56px] rounded-[16px] w-[220px] cursor-pointer bg-[rgb(var(--arcoblue-6))] text-white flex items-center justify-center text-[24px] gap-[10px] customShadow"
        @click="handleSearch"
      >
        <icon-search :size="24" />
        搜索
      </div>
    </div>
    <div :style="{ padding: !props.simpleStyle ? '0 24px' : '0' }">
      <Checkbox
        :model-value="saleScenarioPackage"
        @change="(val)=>checkChange(val as boolean)"
      >
        交通打包价
      </Checkbox>
    </div>
  </div>
</template>

<script setup lang="ts">
import dayjs from 'dayjs'
import { WEEK_TEXT_MAP } from '@/composable/constant'
import PeopleChoose from './people-choose.vue'
import HotelSearch from './hotel-search.vue'
import { RangePicker, Message, Checkbox } from '@arco-design/web-vue'
import { ref, watch } from 'vue'
import { useSearch } from '@/store'
import { CustomerRoomList } from '@/composable/hotel/hotel.d'

const searchStore = useSearch()

const props = defineProps<{
  simpleStyle?: boolean
}>()

const emit = defineEmits<{
  (e: 'search'): void
}>()

const dataTime = ref<string[]>([searchStore.searchInfo.startTime as string, searchStore.searchInfo.endTime as string])
const saleScenarioPackage = ref(false)

const handleSearch = () => {
  searchStore.closeAllTrigger()
  searchStore.cacheSearchInfo = searchStore.searchInfo
  emit('search')
}

watch(dataTime, (val) => {
  if (val[0] == val[1]) return Message.error('开始和结束时间不能为同一天')
  searchStore.setSearchInfo({
    startTime: val[0],
    endTime: val[1],
    startTimeStr: dayjs(val[0]).format('MM月DD日') + `(${WEEK_TEXT_MAP[dayjs(val[0]).day()]})`,
    endTimeStr: dayjs(val[1]).format('MM月DD日') + `(${WEEK_TEXT_MAP[dayjs(val[1]).day()]})`,
  })
})
watch([() => searchStore.searchInfo.startTime, () => searchStore.searchInfo.endTime], (value) => {
  dataTime.value = value as string[]
})
watch(
  () => searchStore.searchInfo.saleScenarioPackage,
  (value) => {
    saleScenarioPackage.value = value === 0 ? true : false
  },
  {
    immediate: true,
  }
)

const checkChange = (val: boolean) => {
  saleScenarioPackage.value = val
  searchStore.setSearchInfo({
    saleScenarioPackage: val ? 0 : 1,
  })
  handleSearch()
}

const handlePeopleSave = (val: CustomerRoomList[]) => {
  searchStore.setSearchInfo({
    customerRoomList: val,
  })
}
</script>

<style lang="less" scoped>
.searchWrap {
  height: 132px;
  border: 1px solid #e2e3e5;
  border-radius: 12px;
}
.customShadow {
  box-shadow: 0px 4px 20px 0px rgba(56, 114, 228, 0.4);
}
</style>
