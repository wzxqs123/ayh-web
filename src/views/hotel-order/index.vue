<template>
  <div
    class="w-[1440px] mx-auto bg-[#fff] pt-[70px]"
    style="min-height: calc(100vh - 332px)"
  >
    <div class="h-[56px] flex items-center text-[rgb(var(--arcoblue-6))] text-[16px] mb-[10px]">
      <div
        @click="() => router.go(-1)"
        class="cursor-pointer"
      >
        <icon-arrow-left
          :size="16"
          class="mr-[12px]"
        />
        查看酒店详情
      </div>
    </div>
    <Form
      :model="form"
      ref="formRef"
      layout="vertical"
      auto-label-width
    >
      <div class="pb-[40px] flex items-start gap-[20px]">
        <div class="flex-auto w-0">
          <div class="custom-card mb-[24px]">
            <div class="title">酒店入住信息</div>
            <div class="px-[24px] py-[20px]">
              <div
                v-for="(room, index) in form.rooms"
                :key="index"
              >
                <div class="leading-[30px] mb-[10px]">
                  {{ `房间${index + 1}` }}
                  （{{ `${room.adultNum}成人` }} <span v-if="room.kidAgeList && room.kidAgeList.length > 0"> {{ `${room.kidAgeList?.length}儿童` }}{{ getAge(room.kidAgeList) }} </span>）
                </div>
                <Row :gutter="20">
                  <Col flex="380px">
                    <FormItem
                      label="姓"
                      :field="`rooms[${index}].familyName`"
                      :rules="[{ required: true, validator: validateNameRule }]"
                    >
                      <Input
                        v-model="room.familyName"
                        placeholder="拼音或英文"
                        :max-length="60"
                      ></Input>
                    </FormItem>
                  </Col>
                  <Col flex="380px">
                    <FormItem
                      label="名"
                      :field="`rooms[${index}].givenName`"
                      :rules="[{ required: true, validator: validateNameRule }]"
                    >
                      <Input
                        v-model="room.givenName"
                        class="w-[360px]"
                        placeholder="拼音或英文"
                        :max-length="60"
                      ></Input>
                    </FormItem>
                  </Col>
                </Row>
              </div>
              <Row :gutter="20">
                <Col flex="380px">
                  <FormItem
                    label="手机号"
                    field="number"
                    :rules="[{ required: true, message: '手机号不能为空' }]"
                  >
                    <Input
                      v-model="form.number"
                      placeholder="请输入电话号码"
                      :max-length="25"
                    ></Input>
                  </FormItem>
                </Col>
                <Col flex="380px">
                  <FormItem
                    label="电子邮箱"
                    field="email"
                    :rules="[
                      { required: true, message: '请输入正确的电子邮件' },
                      { type: 'email', message: '请输入正确邮箱' },
                    ]"
                  >
                    <Input
                      v-model="form.email"
                      placeholder="请输入正确的电子邮件"
                      :max-length="60"
                    ></Input>
                  </FormItem>
                </Col>
              </Row>
            </div>
          </div>
          <!-- 打包价才有机票 -->
          <div
            class="custom-card"
            v-if="orderStore.rpInfo?.saleScenarioPackage === 0 && form.ticketList && form.ticketList.length > 0"
          >
            <div class="title">机票出行信息</div>
            <div class="px-[24px] py-[20px]">
              <div
                v-for="(ticket, index) in form.ticketList"
                :key="index"
              >
                <div class="leading-[30px] mb-[10px]">
                  {{ `旅客${index + 1}` }}
                  <span v-if="typeof ticket.kidAge === 'number'">{{ `（儿童 ${ticket.kidAge}岁）` }}</span>
                  <span v-else>（成人）</span>
                </div>
                <Row :gutter="20">
                  <Col flex="380px">
                    <FormItem
                      label="姓"
                      :field="`ticketList[${index}].familyName`"
                      :rules="[{ required: true, validator: validateNameRule }]"
                    >
                      <Input
                        v-model="ticket.familyName"
                        placeholder="拼音或英文"
                        :max-length="60"
                      ></Input>
                    </FormItem>
                  </Col>
                  <Col flex="380px">
                    <FormItem
                      label="名"
                      :field="`ticketList[${index}].givenName`"
                      :rules="[{ required: true, validator: validateNameRule }]"
                    >
                      <Input
                        v-model="ticket.givenName"
                        class="w-[360px]"
                        placeholder="拼音或英文"
                        :max-length="60"
                      ></Input>
                    </FormItem>
                  </Col>
                </Row>
                <Row :gutter="20">
                  <Col flex="380px">
                    <FormItem
                      label="航班号"
                      :field="`ticketList[${index}].flightNumber`"
                      :rules="[{ required: true, message: '请输入航班号' }]"
                    >
                      <Input
                        v-model="ticket.flightNumber"
                        placeholder="请输入航班号"
                      ></Input>
                    </FormItem>
                  </Col>
                  <Col flex="380px">
                    <FormItem
                      label="日期"
                      :field="`ticketList[${index}].date`"
                      :rules="[{ required: true, message: '请选择日期' }]"
                    >
                      <DatePicker
                        v-model="ticket.date"
                        class="w-[360px]"
                        placeholder="请选择日期"
                        :disabledDate="(current) => dayjs(current).isBefore(dayjs().subtract(1, 'day'))"
                      ></DatePicker>
                    </FormItem>
                  </Col>
                </Row>
                <Row :gutter="20">
                  <Col flex="380px">
                    <FormItem
                      label="起飞机场"
                      :field="`ticketList[${index}].departureAirport`"
                      :rules="[{ required: true, message: '请输入起飞机场' }]"
                    >
                      <Input
                        v-model="ticket.departureAirport"
                        placeholder="请输入起飞机场"
                      ></Input>
                    </FormItem>
                  </Col>
                  <Col flex="380px">
                    <FormItem
                      label="落地机场"
                      :field="`ticketList[${index}].arrivalAirport`"
                      :rules="[{ required: true, message: '请输入落地机场' }]"
                    >
                      <Input
                        v-model="ticket.arrivalAirport"
                        placeholder="请输入落地机场"
                      ></Input>
                    </FormItem>
                  </Col>
                </Row>
                <Row :gutter="20">
                  <Col flex="380px">
                    <FormItem
                      label="客票编号"
                      :field="`ticketList[${index}].ticketNumber`"
                      :rules="[{ required: true, message: '请输入客票编号' }]"
                    >
                      <Input
                        v-model="ticket.ticketNumber"
                        placeholder="请输入客票编号"
                      ></Input>
                    </FormItem>
                  </Col>
                </Row>
              </div>
            </div>
          </div>
          <!-- 备注 -->
          <MarkComponent @save="(value) => (remark = value)"></MarkComponent>
          <!-- 政策 -->
          <div class="border-[1px] border-[#E2E3E5] rounded-[12px] mt-[24px]">
            <div class="h-[60px] flex items-center px-[24px] box-border border-b-[1px] border-b-[E2E3E5] text-[20px]">取消政策</div>
            <div class="px-[24px] pt-[16px] pb-[20px]">
              <div
                class="flex items-center gap-[4px] text-[16px]"
                v-if="orderStore.rpInfo?.currentRefundability"
                :class="[orderStore.rpInfo?.currentRefundability === 'NON_REFUNDABLE' ? 'text-[#F33F3E]' : 'text-[#13AB61]']"
              >
                <img
                  :src="orderStore.rpInfo?.currentRefundability === 'NON_REFUNDABLE' ? 'https://hx-mp-res.hitrips.cn/ayh-web/disabled.png' : 'https://hx-mp-res.hitrips.cn/ayh-web/rule.png'"
                  alt=""
                  class="w-[16px]"
                />
                {{ RuleName[orderStore.rpInfo?.currentRefundability as RuleCode] }}
              </div>
              <div
                class="text-[16px]"
                v-for="ruleItem in orderStore.rpInfo?.refundableList"
                :key="ruleItem.descriptions"
              >
                {{ ruleItem.descriptions }}
              </div>
            </div>
          </div>
          <!-- 酒店政策 -->
          <template v-if="detailData?.policies">
            <OrderDetailPolicies :policies="detailData.policies"></OrderDetailPolicies>
          </template>
          <!-- 重要信息 -->
          <template v-if="detailData?.fees">
            <OrderDetailInfo :fees="detailData.fees"></OrderDetailInfo>
          </template>
        </div>
        <div class="basis-[470px] shrink-0">
          <div class="border border-[#E2E3E5] rounded-[12px] pt-[24px] px-[24px] pb-[18px]">
            <div class="flex items-stretch gap-[20px] mb-[12px]">
              <div class="basis-[82px] shrink-0 rounded-[4px] overflow-hidden">
                <Image
                  :src="detailData?.hotelInfo?.image?.links?.['70px']?.href || 'https://hx-mp-res.hitrips.cn/ayh-web/img-empty.png'"
                  fit="cover"
                  width="100%"
                  height="100%"
                  :preview="false"
                >
                  <template #loader>
                    <div class="loader-animate"></div>
                  </template>
                </Image>
              </div>
              <div class="flex-auto w-0">
                <div class="text-[16px] font-bold mb-[4px]">{{ detailData?.hotelInfo?.name }}</div>
                <div
                  class="text-[#767675] mb-[4px]"
                  v-if="detailData?.hotelInfo?.address"
                >
                  {{ detailData?.hotelInfo?.address }}
                </div>
                <div
                  class="flex items-end gap-[4px]"
                  v-if="detailData?.hotelInfo?.rating"
                >
                  <div class="relative flex items-baseline text-[#101D36] shrink-0">
                    <div class="relative z-20 text-[20px] font-bold">{{ detailData?.hotelInfo?.rating }}</div>
                    <div class="relative z-20 ml-[3px] text-[14px]">分</div>
                    <div class="absolute bottom-[4px] right-0 left-0 h-[6px] rounded-[3px] score-bg"></div>
                  </div>
                </div>
              </div>
            </div>
            <div class="text-[16px] font-bold">{{ roomDetail?.roomName }}</div>
            <div
              class="text-[#373D45] mb-[8px]"
              v-if="roomDetail?.bedGroupsConfigList && roomDetail?.bedGroupsConfigList.length > 0"
            >
              <span v-if="roomDetail?.area?.squareMeters"> {{ roomDetail?.area?.squareMeters }}平方米 </span>
              <span
                v-if="roomDetail?.occupancy?.total"
                class="mx-[8px]"
              >
                |
              </span>
              <span v-if="roomDetail?.occupancy?.total">可入住{{ roomDetail?.occupancy?.total }}人 </span>
              <span
                v-if="roomDetail?.bedGroupsConfigList && roomDetail?.bedGroupsConfigList.length > 0"
                class="mx-[8px]"
              >
                |
              </span>
              <span v-if="roomDetail?.bedGroupsConfigList && roomDetail?.bedGroupsConfigList.length > 0">
                <span>{{ bedName }} </span>
                <template v-if="bedGroupOptions.length > 1">
                  <BedModal
                    :options="bedGroupOptions"
                    :id="form.bedGroupId"
                    @save="
                      (value) => {
                        form.bedGroupId = value
                        getPriceCheck()
                      }
                    "
                  >
                    可选 >
                  </BedModal>
                </template>
              </span>
            </div>
            <div
              class="flex items-center mb-[12px] rounded-[8px] bg-[#F5F5F5] px-[16px] py-[8px] gap-[8px] text-[#373D45]"
              v-if="bedGroupOptions.length > 1"
            >
              <img
                src="https://hx-mp-res.hitrips.cn/ayh-web/info.png"
                width="18"
                alt=""
              />
              <div>无法保证满足床型要求，请联系酒店进行确认</div>
            </div>
            <div class="mb-[8px]">
              <div class="text-[#757B82]">入离时间</div>
              <div>入住时间：{{ route.query.startTime }} 离店时间：{{ route.query.endTime }}</div>
            </div>
            <div class="">
              <div class="text-[#757B82]">餐食</div>
              <div>{{ orderStore.rpInfo?.breakfastAmenities && orderStore.rpInfo.breakfastAmenities.length > 0 ? orderStore.rpInfo.breakfastAmenities.join(' ') : '无餐食' }}</div>
            </div>
            <div class="my-[12px] border-t-[1px] border-dotted border-[#D8D8D8]"></div>
            <div class="border-[1px] rounded-[12px] border-[#E2E3E5] overflow-hidden">
              <div class="border-b-[1px] border-solid border-[#E2E3E5] box-border px-[20px] h-[40px] flex items-center text-[16px] font-bold bg-[#F5F5F5]">价格明细</div>
              <div class="py-[16px] px-[20px]">
                <div class="mb-[8px]">
                  <div class="flex items-baseline justify-between">
                    <div class="text-[#373D45]">
                      <div class="">{{ form.rooms!.length }}房间 X{{ day }}晚</div>
                    </div>
                    <div class="flex items-baseline gap-[2px] text-[#373D45]">
                      <div class="">CNY</div>
                      <div class="">{{ checkPriceData?.roomRate }}</div>
                    </div>
                  </div>
                  <div class="flex items-baseline justify-between">
                    <div class="text-[#373D45]">
                      <div class="text-[14px]">每间每晚平均价</div>
                    </div>
                    <div class="flex items-baseline gap-[2px] text-[#373D45]">
                      <div class="">CNY</div>
                      <div class="">{{ checkPriceData?.roomDaysAveragePrice }}</div>
                    </div>
                  </div>
                  <template
                    v-for="dayItem in checkPriceData?.dayPriceDetail"
                    :key="dayItem.date"
                  >
                    <div class="flex items-baseline justify-between text-[12px] text-[#757B82]">
                      <div class="">
                        {{ dayItem.date }}
                      </div>
                      <div class="flex items-baseline gap-[2px]">
                        <div class="">CNY</div>
                        <div class="">{{ dayItem.roomRate }}</div>
                      </div>
                    </div>
                  </template>
                  <div
                    class="flex items-baseline justify-between text-[12px] text-[#757B82]"
                    v-if="checkPriceData?.roomExclusive"
                  >
                    <div class="">附加费用</div>
                    <div class="flex items-baseline gap-[2px]">
                      <div class="">CNY</div>
                      <div class="">{{ checkPriceData?.roomExclusive }}</div>
                    </div>
                  </div>
                </div>
                <!-- 税费 -->
                <div class="flex items-center justify-between mb-[8px]">
                  <div class="text-[#373D45] flex items-center gap-[4px]">
                    税费
                    <InfoModal title="税费说明"> 这些税款是支付给供应商（e.g. 酒店）的税收回收费用；详情请参阅我们的使用条款。服务费是为您提供预订服务的补偿，其中可能包括供应商收取的费用。 </InfoModal>
                  </div>
                  <div class="flex items-baseline gap-[2px] text-[#373D45]">
                    <div class="">CNY</div>
                    <div class="">{{ checkPriceData?.taxFee || 0 }}</div>
                  </div>
                </div>
                <!-- 附加费用 -->
                <div
                  class="flex items-center justify-between mb-[8px]"
                  v-if="checkPriceData?.exclusive"
                >
                  <div class="text-[#373D45]">附加费用</div>
                  <div class="flex items-baseline gap-[2px] text-[#373D45]">
                    <div class="">CNY</div>
                    <div class="">{{ checkPriceData?.exclusive }}</div>
                  </div>
                </div>
                <!-- 额外费用（酒店到店收取） -->
                <div
                  class="flex items-center justify-between mb-[8px]"
                  v-if="checkPriceData?.mandatoryFee"
                >
                  <div class="text-[#373D45]">
                    额外费用
                    <div class="text-[#757B82] text-[12px]">到店支付</div>
                  </div>
                  <div class="flex items-baseline gap-[2px] text-[#373D45]">
                    <div class="">CNY</div>
                    <div class="">{{ checkPriceData?.mandatoryFee }}</div>
                  </div>
                </div>
                <!-- 度假费用（酒店到店收取） -->
                <div
                  class="flex items-center justify-between mb-[8px]"
                  v-if="checkPriceData?.resortFee"
                >
                  <div class="text-[#373D45]">
                    度假费用
                    <div class="text-[#757B82] text-[12px]">到店支付</div>
                  </div>
                  <div class="flex items-baseline gap-[2px] text-[#373D45]">
                    <div class="">CNY</div>
                    <div class="">{{ checkPriceData?.resortFee }}</div>
                  </div>
                </div>
                <!-- 额外税款 -->
                <div
                  class="flex items-center justify-between mb-[8px]"
                  v-if="checkPriceData?.mandatoryTax"
                >
                  <div class="text-[#373D45]">
                    额外税款
                    <div class="text-[#757B82] text-[12px]">到店支付</div>
                  </div>
                  <div class="flex items-baseline gap-[2px] text-[#373D45]">
                    <div class="">CNY</div>
                    <div class="">{{ checkPriceData?.mandatoryTax }}</div>
                  </div>
                </div>

                <div class="my-[12px] border-t-[1px] border-dotted border-[#D8D8D8]"></div>
                <div class="flex items-center justify-between">
                  <div class="text-[16px] text-[#373D45]">总价</div>
                  <div class="flex items-baseline gap-[2px] text-[#F33F3E] font-bold">
                    <div class="text-[16px]">CNY</div>
                    <div class="text-[24px]">{{ checkPriceData?.propertyInclusive }}</div>
                  </div>
                </div>
                <div class="text-[14px] text-[#757B82] flex justify-end mb-[8px]">含税和费用</div>
                <div class="bg-[#F5F5F5] rounded-[6px] py-[17px] px-[20px]">
                  <div class="flex items-center justify-between text-[#F33F3E] mb-[7px]">
                    <div class="text-[16px]">现在付款</div>
                    <div class="flex items-baseline gap-[2px]">
                      <div class="text-[16px]">CNY</div>
                      <div class="text-[16px]">{{ checkPriceData?.paymentPrice }}</div>
                    </div>
                  </div>

                  <div
                    class="flex items-center justify-between"
                    v-if="typeof checkPriceData?.payOnDelivery === 'number' && checkPriceData?.payOnDelivery > 0"
                  >
                    <div class="text-[16px] text-[#373D45]">到店付款</div>
                    <div class="flex items-center text-[#373D45]">
                      <div class="text-[#757B82]">{{ `（约${checkPriceData?.localPayOnDeliveryUnit}${checkPriceData?.localPayOnDelivery}）` }}</div>
                      <div class="flex items-baseline gap-[2px] text-[#373D45]">
                        <div class="text-[16px]">CNY</div>
                        <div class="text-[16px]">{{ checkPriceData?.payOnDelivery }}</div>
                      </div>
                    </div>
                  </div>

                  <div
                    class="flex items-center justify-end"
                    v-if="checkPriceData?.mandatoryFee"
                  >
                    <div class="flex items-center text-[#757B82]">
                      <div class="text-[#757B82]">（额外费用）</div>
                      <div class="flex items-baseline gap-[2px]">
                        <div class="">CNY</div>
                        <div class="">{{ checkPriceData?.mandatoryFee }}</div>
                      </div>
                    </div>
                  </div>
                  <div
                    class="flex items-center justify-end"
                    v-if="checkPriceData?.resortFee"
                  >
                    <div class="flex items-center text-[#757B82]">
                      <div class="text-[#757B82]">（度假费用）</div>
                      <div class="flex items-baseline gap-[2px]">
                        <div class="">CNY</div>
                        <div class="">{{ checkPriceData?.resortFee }}</div>
                      </div>
                    </div>
                  </div>
                  <div
                    class="flex items-center justify-end"
                    v-if="checkPriceData?.mandatoryTax"
                  >
                    <div class="flex items-center text-[#757B82]">
                      <div class="text-[#757B82]">（额外税款）</div>
                      <div class="flex items-baseline gap-[2px]">
                        <div class="">CNY</div>
                        <div class="">{{ checkPriceData?.mandatoryTax }}</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="mt-[12px] flex items-start gap-[2px]">
                  <div class="text-[#FA5151]">*</div>
                  <div class="text-[#2F2F2F]">此转换是基于当前汇率的近似价格，入住前可能会发生变化。</div>
                </div>
              </div>
            </div>
          </div>
          <div
            class="pt-[16px]"
            :class="[{ errorActive: validateError }]"
            v-if="orderStore.rpInfo?.saleScenarioPackage === 0"
          >
            <Checkbox v-model:model-value="checkboxChecked">我确认该价格为打包价，上述旅客已经预定出行交通，在与旅客的沟通过程中，客房预定将始终与交通预定进行捆绑报价。</Checkbox>
          </div>
          <div class="pt-[8px] text-[#757B82]">
            立即预订代表您已同意<a
              href="https://developer.expediapartnersolutions.com/terms/agent/zh-cn/"
              target="_blank"
            >
              《代理使用条款》 </a
            >和
            <a
              href="https://developer.expediapartnersolutions.com/terms/zh"
              target="_blank"
            >
              《供应商条款》
            </a>
          </div>
          <div class="grid grid-cols-2 gap-[20px] mt-[20px]">
            <Button
              type="primary"
              class="rounded-[8px] h-[56px]"
              long
              @click="handleSave"
              :disabled="loading"
            >
              立即预订
            </Button>
          </div>
        </div>
      </div>
    </Form>
  </div>
  <Modal
    :footer="false"
    v-model:visible="visible"
    hide-title
    :mask="false"
    :bodyStyle="{ backgroundColor: 'transparent' }"
    :style="{ backgroundColor: 'transparent' }"
    :modalStyle="{ backgroundColor: 'transparent' }"
    :escToClose="false"
    :closable="false"
    :maskClosable="false"
  >
    <div class="flex items-center justify-center">
      <Spin dot></Spin>
    </div>
  </Modal>
</template>

<script setup lang="ts">
import { Modal, Button, DatePicker, Image, Checkbox, Row, Col, Form, FormItem, Input, Textarea, Divider, Spin } from '@arco-design/web-vue'
import { ref, onMounted, watch } from 'vue'
import dayjs from 'dayjs'
import { useSearch } from '@/store'
import { useOrder } from '@/store'
import { HotelDetailRes, CreateOrderQuery, CustomerRoomList, RuleName, RuleCode, HotelRoomRatePriceVO } from '@/composable/hotel/hotel.d'
import { useHotel } from '@/composable/hotel/hotel'
import BedModal from './components/bed-modal.vue'
import InfoModal from '@/components/hotel/info-modal.vue'
import OrderDetailInfo from '@/components/hotel/order-detail-info.vue'
import OrderDetailPolicies from '@/components/hotel/order-detail-policies.vue'
import MarkComponent from './components/mark.vue'

const { getHotelDetail, createOrder, priceCheck } = useHotel()
const route = useRoute()
const orderStore = useOrder()
const searchStore = useSearch()

const router = useRouter()

const remark = ref()
const visible = ref(false)
const checkboxChecked = ref(false)
const validateError = ref(false)
const formRef = ref()
const form = ref<Partial<CreateOrderQuery>>({
  rooms: [],
  number: '',
  email: '',
  bedGroupId: '',
  checkIn: route.query.startTime as string,
  checkOut: route.query.endTime as string,
  ratePlanCount: searchStore.ratePlanCount,
  propertyId: orderStore.orderInfo.propertyId,
  roomId: orderStore.orderInfo.roomId,
  roomName: orderStore.orderInfo.roomName,
  rateId: orderStore.rpInfo!.reteId,
})
const detailData = ref<HotelDetailRes>()

const roomDetail = computed(() => {
  return detailData.value?.roomList?.find((item) => item.roomId === orderStore.orderInfo.roomId)
})

const bedGroupOptions = computed(() => {
  return (
    roomDetail.value?.bedGroupsConfigList?.map((item) => ({
      label: item.description,
      value: item.bedGroupId,
    })) || []
  )
})

watch(bedGroupOptions, (val) => {
  form.value.bedGroupId = val[0].value
  getPriceCheck()
})

const bedName = computed(() => {
  return bedGroupOptions.value?.find((item) => item.value === form.value.bedGroupId)?.label
})

const checkPriceData = ref<HotelRoomRatePriceVO>({})
const getPriceCheck = () => {
  const customerRoomList: CustomerRoomList[] = route.query.customerRoomList ? JSON.parse(route.query.customerRoomList as string) : []
  priceCheck({
    propertyId: orderStore.orderInfo.propertyId,
    startDate: route.query.startTime as string,
    endDate: route.query.endTime as string,
    saleScenarioPackage: orderStore.rpInfo?.saleScenarioPackage as number,
    ratePlanCount: searchStore.ratePlanCount,
    bedGroupId: form.value.bedGroupId as string,
    roomId: orderStore.orderInfo.roomId,
    rateId: orderStore.rpInfo!.reteId as string,
    customerRoomList,
  }).then((res) => {
    checkPriceData.value = res.data || {}
  })
}

const day = ref(0)
onMounted(() => {
  const customerRoomList: CustomerRoomList[] = route.query.customerRoomList ? JSON.parse(route.query.customerRoomList as string) : []
  day.value = route.query.endTime ? dayjs(route.query.endTime as string).diff(route.query.startTime as string, 'day') : 0

  getHotelDetail({
    propertyId: orderStore.orderInfo.propertyId,
    startDate: route.query.startTime as string,
    endDate: route.query.endTime as string,
    customerRoomList,
  }).then((res) => {
    detailData.value = res.data
  })

  if (orderStore.rpInfo?.saleScenarioPackage === 0) {
    form.value.ticketList = []
    customerRoomList?.forEach((item) => {
      for (let i = 0; i < item.adultNum; i++) {
        form.value.ticketList?.push({
          givenName: '',
          familyName: '',
          flightNumber: '',
          date: '',
          departureAirport: '',
          arrivalAirport: '',
          ticketNumber: '',
        })
      }
      item.kidAgeList.forEach((kidAge) => {
        form.value.ticketList?.push({
          givenName: '',
          familyName: '',
          flightNumber: '',
          date: '',
          departureAirport: '',
          arrivalAirport: '',
          ticketNumber: '',
          kidAge,
        })
      })
    })
  }

  form.value.rooms = customerRoomList?.map((item) => {
    return {
      givenName: '',
      familyName: '',
      adultNum: item.adultNum,
      kidAgeList: item.kidAgeList,
    }
  })
})

// 验证姓名是否包含中文
const hasChinese = (str: string) => {
  return /[\u4e00-\u9fa5]/.test(str)
}

// 验证姓名规则（只允许英文和拼音）
const validateNameRule = (value: string, cb: (val?: string) => void) => {
  if (!value) {
    cb('请使用英文或拼音')
  } else if (hasChinese(value)) {
    cb('只允许英文和拼音')
  } else {
    cb()
  }
}

const getAge = (ages: number[]) => {
  return ages.map((age) => `${age}岁`).join('、')
}

watch(checkboxChecked, (val) => {
  if (val && validateError.value) {
    validateError.value = false
  }
})

const loading = ref(false)
const handleSave = () => {
  formRef.value.validate().then((res: any) => {
    if (!res) {
      if (orderStore.rpInfo?.saleScenarioPackage === 0 && !checkboxChecked.value) {
        validateError.value = true
        return
      }
      Modal.confirm({
        title: '确认预订？',
        content: `确认预订后将根据您填写的预订信息发起预订`,
        onOk() {
          loading.value = true
          visible.value = true
          createOrder({ ...form.value, totalAmount: checkPriceData.value?.paymentPrice, remark: remark.value })
            .then((res) => {
              if (res.code === 666) {
                // 预定失败跳蛛预定失败页面
                router.replace({
                  path: '/hotel/booking-failed',
                  query: {
                    message: res.errorMsg,
                    id: form.value.propertyId,
                  },
                })
              } else {
                // 预定成功跳转订单详情
                router.replace({
                  path: '/hotel/order-detail',
                  query: {
                    orderId: res.data,
                  },
                })
              }
            })
            .finally(() => {
              visible.value = false
              loading.value = false
            })
        },
      })
    }
  })
}
</script>

<style scoped lang="less">
.custom-card {
  border: 1px solid #e2e3e5;
  border-radius: 12px;
  .title {
    height: 60px;
    line-height: 60px;
    padding: 0 24px;
    box-sizing: border;
    border-bottom: 1px solid #e2e3e5;
    font-weight: 700;
    font-size: 20px;
    color: #07080a;
  }
}

:deep(.arco-form-item-content) {
  .arco-input-wrapper {
    background-color: #fff;
    border: 1px solid #e2e3e5;
    border-radius: 12px;
    &.arco-input-focus {
      border: 1px solid @primary-color;
    }
    .arco-input {
      height: 56px;
    }
  }
  .arco-picker {
    background-color: #fff;
    border: 1px solid #e2e3e5;
    border-radius: 12px;
    height: 56px;
    &.arco-picker-focused {
      border: 1px solid @primary-color;
    }
    .arco-picker-input {
      height: 56px;
    }
  }
}
.score-bg {
  background: linear-gradient(270deg, #4c81eb 0%, rgba(76, 129, 235, 0.37) 100%);
}
:deep(.arco-checkbox) {
  .arco-icon-hover {
    top: -10px;
  }
  .arco-checkbox-label {
    color: #757b82;
  }
}
.errorActive {
  :deep(.arco-checkbox) {
    .arco-checkbox-label {
      color: #ff4222;
    }
    .arco-checkbox-icon {
      border-color: #ff4222;
    }
  }
}
.clause {
  color: @primary-color;
  cursor: pointer;
}
</style>
