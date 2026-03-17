import { ref } from 'vue'
import { defineStore } from 'pinia'
import { HotelRoomRatePriceVO } from '@/composable/hotel/hotel.d'

export interface OrderInfo {
  propertyId: string
  roomId: string
  roomName: string
}

export const useOrder = defineStore(
  'order',
  () => {
    // 搜索条件集合
    const orderInfo = ref<OrderInfo>({
      propertyId: '',
      roomId: '',
      roomName: '',
    })
    const rpInfo = ref<HotelRoomRatePriceVO>()

    const updateOrderInfo = (info: Partial<OrderInfo>) => {
      orderInfo.value = {
        ...orderInfo.value,
        ...info,
      }
    }

    return {
      orderInfo,
      updateOrderInfo,
      rpInfo,
    }
  },
  {
    persist: true,
  }
)
