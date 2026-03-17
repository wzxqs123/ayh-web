export enum RuleCode {
  NON_REFUNDABLE = 'NON_REFUNDABLE',
  REFUNDABLE = 'REFUNDABLE',
  PARTIALLY_REFUNDABLE = 'PARTIALLY_REFUNDABLE',
}
export enum RuleName {
  NON_REFUNDABLE = '不可退款',
  REFUNDABLE = '可限时免费取消',
  PARTIALLY_REFUNDABLE = '收费取消',
}
export interface SearchInfo {
  startTime: string
  endTime: string
  startTimeStr: string
  endTimeStr: string
  regionCode: string
  regionName: string
  superiorRegions: string
  customerRoomList: CustomerRoomList[]
  day: number // 几晚
  saleScenarioPackage: number // 是否打包价  0-打包价 1-非打包价
}

/**
 * com.hixtrip.system.hotel.expedia.client.vo.hotel.HotelRegionVO
 */
export interface HotelRegionVO {
  /**
   * 目的地编码
   */
  regionCode: string
  /**
   * 目的地名称
   */
  regionName: string
  /**
   * 区域类型
   */
  regionsType: RegionsType
  /**
   * 上级区域
   */
  superiorRegions: string
  [property: string]: any
}

/**
 * 区域类型
 */
export enum RegionsType {
  Airport = 'AIRPORT',
  BusStation = 'BUS_STATION',
  City = 'CITY',
  Continent = 'CONTINENT',
  Country = 'COUNTRY',
  HighLevelRegion = 'HIGH_LEVEL_REGION',
  MetroStation = 'METRO_STATION',
  MultiCityVicinity = 'MULTI_CITY_VICINITY',
  Neighborhood = 'NEIGHBORHOOD',
  PointOfInterest = 'POINT_OF_INTEREST',
  ProvinceState = 'PROVINCE_STATE',
  TrainStation = 'TRAIN_STATION',
}

export interface HotelDetailQuery {
  propertyId: string
  startDate: string
  endDate: string
  /** 客房信息集合 */
  customerRoomList: CustomerRoomList[]
}
export interface CustomerRoomList {
  /** 成人数 */
  adultNum: number
  /** 儿童年龄集 */
  kidAgeList: number[]
}

/**
 * 查询酒店详情
 */
export interface HotelDetailRes {
  /**
   * 服务设施
   */
  amenities?: HotelAmenitiesVO[]
  /**
   * 酒店介绍
   */
  descriptions?: HotelDescriptionsVO
  /**
   * 重要信息
   */
  fees?: HotelFeesVO
  /**
   * 酒店基础信息
   */
  hotelInfo?: HotelBaseInfoVO
  /**
   * 政策
   */
  policies?: HotelPoliciesVO
  /**
   * 酒店房间信息
   */
  roomList?: HotelRoomInfoVO[]
  [property: string]: any
}

/**
 * 服务设施
 *
 */
export interface HotelAmenitiesVO {
  /**
   * 设施名称
   */
  amenityCategoriesEnum?: AmenityCategoriesEnum
  /**
   * 设施名称集合
   */
  nameList?: string[]
  [property: string]: any
}

/**
 * 设施名称
 */
export enum AmenityCategoriesEnum {
  AccessibleBathroom = 'ACCESSIBLE_BATHROOM',
  AccessibleParking = 'ACCESSIBLE_PARKING',
  AccessibleWheelchair = 'ACCESSIBLE_WHEELCHAIR',
  AirConditioning = 'AIR_CONDITIONING',
  AirportTransfer = 'AIRPORT_TRANSFER',
  AllInclusive = 'ALL_INCLUSIVE',
  Bar = 'BAR',
  Casino = 'CASINO',
  Crib = 'CRIB',
  DryCleaningLaundry = 'DRY_CLEANING_LAUNDRY',
  Dryer = 'DRYER',
  ElectricChargingStation = 'ELECTRIC_CHARGING_STATION',
  FreeAirportTransfer = 'FREE_AIRPORT_TRANSFER',
  FreeAllMeals = 'FREE_ALL_MEALS',
  FreeBreakfast = 'FREE_BREAKFAST',
  FreeBreakfast1_Or2_Guests = 'FREE_BREAKFAST_1_OR_2_GUESTS',
  FreeDinner = 'FREE_DINNER',
  FreeLunch = 'FREE_LUNCH',
  FreeWifi = 'FREE_WIFI',
  Gym = 'GYM',
  HotTub = 'HOT_TUB',
  Kitchen = 'KITCHEN',
  MeetingFacility = 'MEETING_FACILITY',
  OceanView = 'OCEAN_VIEW',
  Other = 'OTHER',
  Parking = 'PARKING',
  PetsAllowed = 'PETS_ALLOWED',
  RestaurantInHotel = 'RESTAURANT_IN_HOTEL',
  SPAServices = 'SPA_SERVICES',
  SwimmingPool = 'SWIMMING_POOL',
  Washer = 'WASHER',
  WaterPark = 'WATER_PARK',
  Wifi = 'WIFI',
}

/**
 * 酒店介绍
 *
 */
export interface HotelDescriptionsVO {
  /**
   * 其他设施描述
   */
  amenities?: string
  /**
   * 其他设施/服务
   */
  businessAmenities?: string
  /**
   * 酒店描述
   */
  location?: string
  /**
   * 客房特色
   */
  rooms?: string
  [property: string]: any
}

/**
 * 重要信息
 *
 */
export interface HotelFeesVO {
  /**
   * 其他注意事项
   */
  generals?: string[]
  /**
   * 其他注意事项
   * policies.know_before_you_go
   */
  knowBeforeYouGo?: string
  /**
   * 费用
   */
  mandatory?: string
  /**
   * 其他项目
   */
  optional?: string
  [property: string]: any
}

/**
 * 酒店基础信息
 *
 */
export interface HotelBaseInfoVO {
  /**
   * 酒店地址
   */
  address?: string
  /**
   * 酒店主图
   */
  image?: ImageVO
  /**
   * 酒店图片集合
   */
  imageList?: ImageVO[]
  /**
   * 纬度
   */
  latitude?: string
  /**
   * 经度
   */
  longitude?: string
  /**
   * 酒店名称
   */
  name?: string
  /**
   * 酒店id
   */
  propertyId?: string
  /**
   * 酒店评分
   */
  rating?: string
  /**
   * 酒店星级
   */
  starRating?: string
  /**
   * 酒店标签
   */
  tags?: string[]
  [property: string]: any
}

/**
 * 酒店主图
 *
 */
export interface ImageVO {
  caption?: string
  category?: number
  heroImage?: boolean
  links?: MapImageUrlVO
  [property: string]: any
}

/**
 * 图片
 */
export interface MapImageUrlVO {
  key?: Key
  [property: string]: any
}

/**
 * key
 */
export interface Key {
  href?: string
  method?: string
  [property: string]: any
}

/**
 * 政策
 *
 */
export interface HotelPoliciesVO {
  /**
   * 进入方式
   */
  accessMethod?: string
  /**
   * 入住政策 - 对应"入住"部分
   */
  checkin?: CheckInVO
  /**
   * 退房政策 - 对应"退房"部分
   */
  checkout?: CheckOutVO
  /**
   * 儿童政策 - 对应"儿童及加床"部分
   */
  childrenPolicy?: string
  /**
   * 宠物政策
   * attributes.pets
   */
  pets?: string[]
  /**
   * 特殊入住说明
   * checkin.special_instructions
   */
  specialInstructions?: string
  [property: string]: any
}
/**
 * 退房政策 - 对应"退房"部分
 */
export interface CheckOutVO {
  /**
   * 退房说明
   */
  instructions?: string
  /**
   * 退房时间
   */
  time?: string
  [property: string]: any
}

/**
 * 入住政策 - 对应"入住"部分
 */
export interface CheckInVO {
  /**
   * 开始时间
   */
  beginTime?: string
  /**
   * 结束时间
   */
  endTime?: string
  /**
   * 入住说明
   */
  instructions?: string
  /**
   * 最小入住年龄
   */
  minAge?: number
  /**
   * 特殊说明
   */
  specialInstructions?: string
  /**
   * 办理入住时间
   */
  twentyFourHour?: string
  [property: string]: any
}

/**
 * 酒店房型信息
 *
 */
export interface HotelRoomInfoVO {
  /**
   * 房型设施名称列表
   */
  amenityList?: HotelAmenitiesVO[]
  /**
   * 面积
   */
  area?: HotelRoomAreaVO
  /**
   * 床型
   * 大部分只有一条数据（不排除多条）
   */
  bedGroupsConfigList?: HotelRoomBedGroupsVO[]
  /**
   * 房型主图
   */
  image?: ImageVO
  /**
   * 房型图片列表
   */
  imageList?: ImageVO[]
  /**
   * 最大入住人数
   * rooms.occupancy
   */
  occupancy?: OccupancyVO
  /**
   * 概况（平方、最大入住人数、设施、床型（单床、双床等）组合）
   * rooms.descriptions.overview
   */
  overview?: string
  /**
   * 房型id
   */
  roomId?: string
  /**
   * 房型名称
   */
  roomName?: string
  [property: string]: any
}

/**
 * 最大入住人数
 * rooms.occupancy
 */
export interface OccupancyVO {
  /**
   * 成人数
   */
  adults?: number
  /**
   * 儿童数
   */
  children?: number
  /**
   * 总人数
   */
  total?: number
  [property: string]: any
}

/**
 * 面积
 */
export interface HotelRoomAreaVO {
  /**
   * 面积（英尺方）
   */
  squareFeet?: number
  /**
   * 面积（平方米）
   */
  squareMeters?: number
  [property: string]: any
}

export interface HotelSuggestQuery {
  regionCode: string
  regionName: string
  startDate?: string
  endDate?: string
  customerRoomList: CustomerRoomList[]
  cursor?: any
  pageSize?: number
  saleScenarioPackage: number
}

export interface HotelSearchRes {
  cursor?: any
  hasMore: boolean
  records?: HotelVO[]
  total?: number
  [property: string]: any
}
export interface HotelVO {
  /**
   * 最低价
   */
  lowPrice?: number
  /**
   * 酒店基础信息
   */
  propertyInfo?: HotelBaseInfoVO
  /**
   * 总价
   */
  totalPrice?: number
  [property: string]: any
}

export interface HotelRateQuery {
  /** 酒店id */
  propertyIds: string[]
  /** 查询rp数量 <= 3  */
  ratePlanCount: number
  saleScenarioPackage: number
  startDate?: string
  endDate?: string
  customerRoomList: CustomerRoomList[]
}

export interface PriceCheckQuery {
  /** 酒店id */
  propertyId: string
  roomId: string
  rateId: string
  /** 床型Id */
  bedGroupId: string
  /** 查询rp数量 <= 3  */
  ratePlanCount: number
  saleScenarioPackage: number
  startDate?: string
  endDate?: string
  customerRoomList: CustomerRoomList[]
}

/**
 * 查询酒店价格套餐信息
 */
export interface HotelRateRes {
  /**
   * 起步价
   */
  lowPrice?: number
  /**
   * 酒店id
   */
  propertyId?: string
  /**
   * 房型价格信息
   * key:房型id, value: 房型价格套餐列表
   */
  roomList?: HotelRoomPriceVO[]
  /**
   * 总打包价
   */
  totalPrice?: number
  [property: string]: any
}
export interface HotelRoomPriceVO {
  /**
   * 起步价(房型里面最低的)
   */
  lowPrice?: number
  /**
   * 房型id
   */
  roomId?: string
  /**
   * 房型价格信息
   * key:房型id, value: 房型价格套餐列表
   */
  roomRateList?: HotelRoomRatePriceVO[]
  /**
   * 总打包价(房型里面最低的)
   */
  totalPrice?: number
  [property: string]: any
}
export interface HotelRoomRatePriceVO {
  /**
   * 餐食/ 服务设施（如果返回为空,则表示没有服务设施）
   */
  amenities?: string[]
  /**
   * 可用房间数
   */
  availableRooms?: number
  /**
   * 床型集合
   */
  bedGroupsList?: HotelRoomBedGroupsVO[]
  /**
   * 早餐设施
   */
  breakfastAmenities?: string[]
  /**
   * Expedia平台服务费
   */
  expediaFee?: number
  /**
   * 起步价
   */
  lowPrice?: number
  /**
   * 强制费用（酒店到店收取）
   */
  mandatoryFee?: number
  /**
   * 城市税
   */
  mandatoryTax?: number
  /**
   * 入住时需要支付的押金
   */
  refundableDamageDeposit?: number
  /**
   * 取消规则集合
   */
  refundableList?: HotelRefundableVO[]
  /**
   * 度假费（酒店到店收取）
   */
  resortFee?: number
  /**
   * 套餐id
   */
  reteId?: string
  /**
   * 基础房费
   */
  roomRate?: number
  /**
   * 房间状态 0:可预定，1：不可预定
   */
  status?: number
  /**
   * 额外人员费用（如果有）
   */
  stay?: number
  /**
   * 总打包价
   */
  totalPrice?: number
  /**
   * 0 - 打包价，1 - 非打包价
   */
  saleScenarioPackage?: number
  [property: string]: any
}
/**
 * 床位配置
 */
export interface HotelRoomBedGroupsVO {
  /**
   * 床型id
   */
  bedGroupId?: string
  /**
   * 床型描述
   */
  description?: string
  [property: string]: any
}

/**
 * 取消政策
 */
export interface HotelRefundableVO {
  /**
   * 取消描述
   */
  descriptions?: string
  /**
   * 时间开始范围
   */
  endTime?: string
  /**
   * 作为罚款所计费的晚数
   */
  nights?: string
  /**
   * 罚款总预定费的占比
   */
  percent?: string
  /**
   * 时间开始范围
   */
  startTime?: string
  [property: string]: any
}
/**
 * 预定下单
 */
export interface CreateOrderQuery {
  /**
   * 床组ID
   */
  bedGroupId: string
  checkIn: string
  checkOut: string
  /**
   * 客户邮箱地址
   */
  email: string
  /**
   * 电话号码
   */
  number: string
  /**
   * 酒店ID
   */
  propertyId: string
  /**
   * 价格套餐ID
   */
  rateId: string
  ratePlanCount: number
  /**
   * 房间ID
   */
  roomId: string
  /**
   * 房间名
   */
  roomName: string
  /**
   * 房间预订信息列表
   */
  rooms: OrderBookingRoomDTO[]
  /**
   * 机票出行信息
   */
  ticketList?: OrderTicketDTO[]
  /**
   * 预计支付的总金额
   */
  totalAmount?: number
  [property: string]: any
}

/**
 * 房间预订信息 *必传
 */
export interface OrderBookingRoomDTO {
  adultNum: number
  /**
   * 姓氏 - 最大60字符
   */
  familyName: string
  /**
   * 名字 - 最大60字符
   */
  givenName: string
  /**
   * 儿童年龄列表
   */
  kidAgeList?: number[]
  /**
   * 是否吸烟
   */
  smoking?: boolean
  /**
   * 特殊要求
   */
  specialRequest?: string
  [property: string]: any
}

/**
 * 机票出行信息
 */
export interface OrderTicketDTO {
  /**
   * 落地机场
   */
  arrivalAirport?: string
  /**
   * 日期
   */
  date?: string
  /**
   * 起飞机场
   */
  departureAirport?: string
  /**
   * 姓氏 - 最大60字符
   */
  familyName: string
  /**
   * 航班号
   */
  flightNumber?: string
  /**
   * 名字 - 最大60字符
   */
  givenName: string
  /**
   * 客票编号
   */
  ticketNumber?: string
  [property: string]: any
}

/**
 * 订单详情
 */
export interface OrderDetailRes {
  /**
   * 退订政策
   */
  cancelPenalties?: CancelPenaltyVO[]
  /**
   * 退订价格
   */
  cancelRefund?: AmountVO
  /**
   * 入住时间
   */
  checkIn?: string
  /**
   * 退房时间
   */
  checkOut?: string
  /**
   * 创建时间
   */
  createTime?: string
  /**
   * 酒店信息
   */
  hotel?: OrderHotelVO
  /**
   * 订单id
   */
  itineraryId?: string
  /**
   * 不可退时间段
   */
  nonrefundableDateRanges?: DateRangeVO[]
  /**
   * 订单id
   */
  orderId?: string
  /**
   * 价格
   */
  price?: AmountVO
  /**
   * 订单价格信息
   */
  priceInfo?: HotelRoomRatePriceInfoDTO
  /**
   * 是否可退
   */
  currentRefundability?: string
  /**
   * 退款金额
   */
  refundAmount?: string
  /**
   * 退款结束时间
   */
  refundEndTime: string
  /**
   * 退款开始时间
   */
  refundStartTime: string
  /**
   * 订单退款状态
   */
  refundStatus?: RefundStatus
  /**
   * 订房必读
   */
  reservationMustRead?: ReservationMustReadVO
  /**
   * 房型信息
   */
  rooms?: RoomVO[]
  /**
   * 订单状态
   */
  status?: Status
  /**
   * 机票信息
   */
  ticketList?: HotelOrderTicketVO[]
  [property: string]: any
}

/**
 * 取消政策
 */
export interface CancelPenaltyVO {
  /**
   * 取消扣费金额
   */
  amount?: string
  /**
   * 币种
   */
  currency?: string
  /**
   * 可取消结束时间
   */
  end?: string
  /**
   * 可取消开始时间
   */
  start?: string
  [property: string]: any
}

/**
 * 退订价格
 */
export interface AmountVO {
  /**
   * 币种
   */
  currency?: string
  /**
   * 收费类型
   */
  type?: string
  /**
   * 金额
   */
  value?: string
  [property: string]: any
}

/**
 * 酒店信息
 */
export interface OrderHotelVO {
  /**
   * 地址
   */
  address?: string
  /**
   * 图片
   */
  imageUrl?: MapImageUrlVO
  /**
   * 名称
   */
  name?: string
  [property: string]: any
}

/**
 * 时间范围
 */
export interface DateRangeVO {
  /**
   * 结束时间
   */
  end?: string
  /**
   * 开始时间
   */
  start?: string
  [property: string]: any
}

/**
 * 订单价格信息
 */
export interface HotelRoomRatePriceInfoDTO {
  /**
   * 总到店付费用（本地货币）
   */
  localPayOnDelivery?: number
  /**
   * 本地货币单位
   */
  localPayOnDeliveryUnit?: string
  /**
   * 起步价
   */
  lowPrice?: number
  /**
   * 强制费用（酒店到店收取）
   */
  mandatoryFee?: number
  /**
   * 城市税（酒店到店收取）
   */
  mandatoryTax?: number
  /**
   * 税费
   */
  taxFee?: number
  /**
   * 总到店付费用
   */
  payOnDelivery?: number
  /**
   * 度假费（酒店到店收取）
   */
  resortFee?: number
  /**
   * 房间费用明细(每个房间的费用（包含服务费）)
   */
  roomPriceDetail?: number[]
  /**
   * 基础房费
   */
  roomRate?: number
  /**
   * 额外人员费用（如果有）
   */
  stay?: number
  /**
   * 总支付价（不包含到店付款价格）
   */
  totalPrice?: number
  [property: string]: any
}
/**
 * 订单退款状态
 */
export enum RefundStatus {
  /** 已退款 */
  Refunded = 'REFUNDED',
  /** 退款失败 */
  Refundfailed = 'REFUNDFAILED',
  /** 退款中 */
  Refunding = 'REFUNDING',
  /** 未退款 */
  Unrefund = 'UNREFUND',
}
/**
 * 订房必读
 */
export interface ReservationMustReadVO {
  /**
   * 入住
   */
  checkIn?: CheckInVO
  /**
   * 退房
   */
  checkOut?: CheckOutVO
  /**
   * 费用
   */
  fees?: FeesVO
  /**
   * 政策
   */
  policies?: PoliciesVO
  [property: string]: any
}

/**
 * 费用
 */
export interface FeesVO {
  /**
   * 强制费用
   */
  mandatory?: string
  /**
   * 可选费用
   */
  optional?: string
  [property: string]: any
}
/**
 * 政策
 */
export interface PoliciesVO {
  /**
   * 预定须知
   */
  knowBeforeYouGo?: string
  [property: string]: any
}
/**
 * 房间信息
 */
export interface RoomVO {
  /**
   * 成人数量
   */
  adultNum?: number
  /**
   * 面积
   */
  area?: string
  /**
   * 床型
   */
  bedGroups?: string[]
  /**
   * 邮箱
   */
  email?: string
  /**
   * 房间入住人姓
   */
  familyName?: string
  /**
   * 房间入住人名
   */
  givenName?: string
  /**
   * 房间id
   */
  id?: string
  /**
   * 儿童年龄（长度即是儿童人数）
   */
  kidAgeList?: number[]
  /**
   * 其他费用/酒店强制收取费用（酒店到店收取）
   */
  mandatoryFee?: number
  /**
   * 城市税
   */
  mandatoryTax?: number
  /**
   * 餐食
   */
  meals?: string[]
  /**
   * 最大允许入住人数
   */
  occupancy?: number
  /**
   * 房间入住人联系方式
   */
  phone?: string
  /**
   * 度假费（酒店到店收取）
   */
  resortFee?: number
  /**
   * 额外人员费用（如果有）
   */
  stay?: number
  /**
   * 房间类型
   */
  type?: string
  [property: string]: any
}
/**
 * 订单状态
 */
export enum Status {
  /**已取消 */
  Canceled = 'CANCELED',
  /**待出行 */
  Checking = 'CHECKING',
  /**已完成 */
  Completed = 'COMPLETED',
  /**待确认 */
  Confirming = 'CONFIRMING',
  /**支付中 */
  Paying = 'PAYING',
}
/**
 * 机票出行信息
 */
export interface HotelOrderTicketVO {
  /**
   * 落地机场
   */
  arrivalAirport?: string
  /**
   * 日期
   */
  date?: string
  /**
   * 起飞机场
   */
  departureAirport?: string
  /**
   * 姓氏 - 最大60字符
   */
  familyName?: string
  /**
   * 航班号
   */
  flightNumber?: string
  /**
   * 名字 - 最大60字符
   */
  givenName?: string
  /**
   * 客票编号
   */
  ticketNumber?: string
  [property: string]: any
}

/**
 * 订单列表参数
 */
export interface OrderListQuery {
  /**
   * 行程id
   */
  itineraryId?: string
  /**
   * 订单id
   */
  orderId?: string
  /**
   * 酒店id
   */
  propertyId?: string
  /**
   * 状态，null查询全部
   */
  status?: Status
  statusList?: string[]
  [property: string]: any
}
