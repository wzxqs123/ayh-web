import useFetch from '@/fetch/use-fetch'
import { Result } from '@/types/fetch'
import { PageResult } from '@/types/page'
import { HotelSuggestQuery, HotelSearchRes, HotelDetailRes, HotelRegionVO, HotelDetailQuery, HotelRateQuery, HotelRateRes, CreateOrderQuery, OrderDetailRes, PriceCheckQuery, HotelRoomRatePriceVO } from './hotel.d'
import { SERVICE_TOOLS_GATEWAY } from '../constant'

const fetch = useFetch()
export const useHotel = () => {
  // 查询酒店详情
  const getHotelDetail = (params: HotelDetailQuery) => {
    return fetch.post<Result<HotelDetailRes>>(`/app/${SERVICE_TOOLS_GATEWAY}/query/hotel/detail`, params)
  }

  // 分页查询目的地列表
  const getRegionsData = (params: { name: string }) => {
    return fetch.post<PageResult<HotelRegionVO>>(`/app/${SERVICE_TOOLS_GATEWAY}/query/regions/page`, params)
  }

  // 分页查询酒店列表
  const getHotelSearch = (params: HotelSuggestQuery) => {
    return fetch.post<Result<HotelSearchRes>>(`/app/${SERVICE_TOOLS_GATEWAY}/query/hotel/page`, params)
  }

  // 查询酒店价格套餐信息
  const getHotelRate = (params: HotelRateQuery) => {
    return fetch.post<Result<HotelRateRes[]>>(`/app/${SERVICE_TOOLS_GATEWAY}/query/hotel/rate`, params)
  }

  // 预定下单
  const createOrder = (params: Partial<CreateOrderQuery>) => {
    return fetch.post<Result<string>>(`/app/${SERVICE_TOOLS_GATEWAY}/command/order/create`, params)
  }

  // 订单详情
  const getOrderDetail = (orderId: string) => {
    return fetch.get<Result<OrderDetailRes>>(`/app/${SERVICE_TOOLS_GATEWAY}/query/order/detail/${orderId}`)
  }

  // 取消订单
  const cancelOrder = (params: { orderId: string }) => {
    return fetch.post<Result<boolean>>(`/app/${SERVICE_TOOLS_GATEWAY}/command/order/cancel`, params)
  }

  // 单据下载 - 发送邮件
  const saveDocument = (params: { orderId: string }) => {
    return fetch.post<Result<boolean>>(`/app/${SERVICE_TOOLS_GATEWAY}/command/order/send-email`, params)
  }

  // 价格检查
  const priceCheck = (params: PriceCheckQuery) => {
    return fetch.post<Result<HotelRoomRatePriceVO>>(`/app/${SERVICE_TOOLS_GATEWAY}/query/order/price/check`, params)
  }

  // 价格检查
  const OrderRemark = (params: { orderId: string; remark?: string }) => {
    return fetch.post<Result<boolean>>(`/app/${SERVICE_TOOLS_GATEWAY}/command/order/remark`, params)
  }

  return {
    getHotelDetail,
    getRegionsData,
    getHotelSearch,
    getHotelRate,
    createOrder,
    getOrderDetail,
    cancelOrder,
    saveDocument,
    priceCheck,
    OrderRemark,
  }
}
