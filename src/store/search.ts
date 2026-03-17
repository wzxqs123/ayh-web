import { ref } from 'vue'
import { defineStore } from 'pinia'
import dayjs from 'dayjs'
import { WEEK_TEXT_MAP } from '@/composable/constant'
import { SearchInfo } from '@/composable/hotel/hotel.d'

export const startTime = dayjs().format('YYYY-MM-DD')
export const endTime = dayjs().add(1, 'day').format('YYYY-MM-DD')
export const startTimeStr = dayjs(startTime).format('MM月DD日') + `(${WEEK_TEXT_MAP[dayjs(startTime).day()]})`
export const endTimeStr = dayjs(endTime).format('MM月DD日') + `(${WEEK_TEXT_MAP[dayjs(endTime).day()]})`
export const day = dayjs(endTime).diff(startTime, 'day')

export const useSearch = defineStore(
  'search',
  () => {
    // rp条数
    const ratePlanCount = 3
    // 搜索条件集合-搜索后的缓存
    const cacheSearchInfo = ref<Partial<SearchInfo>>({
      startTime,
      endTime,
      startTimeStr,
      endTimeStr,
      customerRoomList: [
        {
          adultNum: 1,
          kidAgeList: [],
        },
      ],
      day,
      saleScenarioPackage: 1,
    })
    // 搜索条件集合
    const searchInfo = ref<Partial<SearchInfo>>({
      startTime,
      endTime,
      startTimeStr,
      endTimeStr,
      customerRoomList: [
        {
          adultNum: 1,
          kidAgeList: [],
        },
      ],
      day,
      saleScenarioPackage: 1,
    })
    // 关键词搜索 trigger
    const visible = ref(false)
    // 房客
    const peopleVisible = ref(false)
    // 城市搜索 trigger
    const citySearchVisible = ref(false)

    watch([() => searchInfo.value.startTime, () => searchInfo.value.endTime], () => {
      setSearchInfo({
        day: dayjs(searchInfo.value.endTime).diff(searchInfo.value.startTime, 'day'),
      })
    })

    const setSearchInfo = (info: Partial<SearchInfo>) => {
      searchInfo.value = {
        ...searchInfo.value,
        ...info,
      }
    }
    const setCacheSearchInfo = (info: Partial<SearchInfo>) => {
      cacheSearchInfo.value = {
        ...cacheSearchInfo.value,
        ...info,
      }
    }

    const setVisible = (status: boolean) => {
      visible.value = status
    }
    const setPeopleVisible = (status: boolean) => {
      peopleVisible.value = status
    }

    const setCitySearchVisible = (status: boolean) => {
      citySearchVisible.value = status
    }

    const closeHotelTrigger = () => {
      visible.value = false
    }
    const closePeopleTrigger = () => {
      peopleVisible.value = false
    }
    const closeAllTrigger = () => {
      closeHotelTrigger()
      closePeopleTrigger()
    }

    return {
      cacheSearchInfo,
      setCacheSearchInfo,
      searchInfo,
      setSearchInfo,
      visible,
      setVisible,
      peopleVisible,
      setPeopleVisible,
      citySearchVisible,
      setCitySearchVisible,
      closeAllTrigger,
      closePeopleTrigger,
      closeHotelTrigger,
      ratePlanCount,
    }
  },
  {
    persist: {
      pick: ['cacheSearchInfo'],
    },
  }
)
