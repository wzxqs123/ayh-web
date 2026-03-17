<template>
  <div
    class="w-[1440px] mx-auto bg-[#fff] pt-[70px]"
    style="min-height: calc(100vh - 332px)"
  >
    <div class="h-[56px] flex items-center text-[rgb(var(--arcoblue-6))] text-[16px] mb-[10px]">
      <div
        @click="goOrderList"
        class="cursor-pointer"
      >
        <icon-arrow-left
          :size="16"
          class="mr-[12px]"
        />
        酒店订单
      </div>
    </div>

    <div class="pb-[40px] flex items-start gap-[20px]">
      <div class="flex-auto w-0">
        <div class="border-[1px] border-[#E2E3E5] rounded-[12px] pt-[24px] pr-[24px] pb-[20px] mb-[24px]">
          <div class="h-[28px] flex items-center gap-[12px]">
            <div class="bg-[#373D45] h-[28px] w-[6px] rounded-tr-[4px] rounded-br-[4px]"></div>
            <div class="text-[24px] font-bold">{{ getOrderStatusName(detailData?.status as Status) }}</div>
          </div>
          <div class="pt-[12px] pl-[20px]">
            <div class="flex items-center gap-[8px]">
              <div class="text-[#757B82]">
                {{ getOrderDesc(detailData?.status)
                }}<span v-if="detailData?.status === Status.Canceled"
                  >, 退回金额<span class="text-[#FA5151]">{{ `CNY${detailData?.refundAmount || 0}` }}</span></span
                >
              </div>
              <!-- <div
                class="flex items-center gap-[2px]"
                v-if="detailData?.refundStatus && detailData?.refundStatus !== RefundStatus.Unrefund"
              >
                <div class="text-[#13AB61]">{{ getRefundStatusName(detailData!.refundStatus as RefundStatus) }}</div>
                >
              </div> -->
            </div>
            <div class="mt-[12px] mb-[20px] border-t-[1px] border-dotted border-[#D8D8D8]"></div>
            <div class="bg-[#F5F5F5] rounded-[12px] py-[10px] px-[24px] gap-[18px] grid grid-cols-2">
              <Row
                class="col-span-2"
                :gutter="20"
              >
                <Col flex="140px">行程编码</Col>
                <Col flex="auto">{{ detailData?.itineraryId || '--' }}</Col>
              </Row>
              <div class="col-span-2 grid grid-cols-2 gap-[18px]">
                <Row
                  :gutter="20"
                  v-for="(room, index) in detailData?.rooms"
                  :key="room.confirmationId"
                >
                  <Col flex="140px">房间{{ index + 1 }}确认编号</Col>
                  <Col flex="auto">{{ room.confirmationId || '--' }}</Col>
                </Row>
              </div>
              <Row :gutter="20">
                <Col flex="140px">订单号</Col>
                <Col flex="auto">{{ detailData?.orderId }}</Col>
              </Row>
              <Row :gutter="20">
                <Col flex="140px">预订日期</Col>
                <Col flex="auto">{{ detailData?.createTime }}</Col>
              </Row>
              <Row :gutter="20">
                <Col flex="140px">预订操作人</Col>
                <Col flex="auto">{{ detailData?.userName || '-' }}</Col>
              </Row>
              <Row :gutter="20">
                <Col flex="140px">备注更新人</Col>
                <Col flex="auto">{{ detailData?.remarkUpdateName || '-' }}</Col>
              </Row>
            </div>
          </div>
        </div>
        <div class="custom-card">
          <div class="title">入住信息</div>
          <div class="px-[24px] py-[20px]">
            <div
              v-for="(room, index) in detailData?.rooms"
              :key="index"
              class="mb-[10px]"
            >
              <div class="leading-[30px] mb-[10px] text-[18px] font-bold">
                {{ `房间${index + 1}` }}
                （{{ `${room.adultNum}成人` }} <span v-if="room.kidAgeList && room.kidAgeList.length > 0"> {{ `${room.kidAgeList?.length}儿童` }}{{ getAge(room.kidAgeList) }} </span>）
              </div>
              <div class="pb-[10px] border-b-[1px] border-[#E2E3E5] grid grid-cols-2 gap-[20px] text-[16px]">
                <div>
                  <div class="mb-[4px]">姓</div>
                  <div class="font-bold">{{ room.familyName }}</div>
                </div>
                <div>
                  <div class="mb-[4px]">名</div>
                  <div class="font-bold">{{ room.givenName }}</div>
                </div>
              </div>
            </div>
            <div class="mt-[10px] grid grid-cols-2 gap-[20px] text-[16px]">
              <div>
                <div class="mb-[4px]">手机号</div>
                <div class="font-bold">{{ detailData?.phone }}</div>
              </div>
              <div>
                <div class="mb-[4px]">电子邮箱</div>
                <div class="font-bold">{{ detailData?.email }}</div>
              </div>
            </div>
          </div>
        </div>

        <div
          class="custom-card mt-[24px]"
          v-if="detailData?.ticketList && detailData.ticketList.length > 0"
        >
          <div class="title">机票出行信息</div>
          <div class="px-[24px] py-[20px]">
            <div
              v-for="(ticket, index) in detailData.ticketList"
              :key="index"
              :class="[index !== detailData.ticketList.length - 1 ? 'mb-[20px]' : '']"
            >
              <div class="leading-[30px] mb-[10px] text-[18px] font-bold">
                {{ `旅客${index + 1}` }}
                <span v-if="typeof ticket.kidAge === 'number'">{{ `（儿童 ${ticket.kidAge}岁）` }}</span>
                <span v-else>（成人）</span>
              </div>
              <div class="pb-[10px] border-b-[1px] border-[#E2E3E5] grid grid-cols-2 gap-[20px] text-[16px] mb-[10px]">
                <div>
                  <div class="mb-[4px]">姓</div>
                  <div class="font-bold">{{ ticket.familyName }}</div>
                </div>
                <div>
                  <div class="mb-[4px]">名</div>
                  <div class="font-bold">{{ ticket.givenName }}</div>
                </div>
              </div>
              <div class="pb-[10px] border-b-[1px] border-[#E2E3E5] grid grid-cols-2 gap-[20px] text-[16px] mb-[10px]">
                <div>
                  <div class="mb-[4px]">航班号</div>
                  <div class="font-bold">{{ ticket.flightNumber }}</div>
                </div>
                <div>
                  <div class="mb-[4px]">日期</div>
                  <div class="font-bold">{{ ticket.date }}</div>
                </div>
              </div>
              <div class="pb-[10px] border-b-[1px] border-[#E2E3E5] grid grid-cols-2 gap-[20px] text-[16px] mb-[10px]">
                <div>
                  <div class="mb-[4px]">起飞机场</div>
                  <div class="font-bold">{{ ticket.departureAirport }}</div>
                </div>
                <div>
                  <div class="mb-[4px]">落地机场</div>
                  <div class="font-bold">{{ ticket.arrivalAirport }}</div>
                </div>
              </div>
              <div
                class="grid grid-cols-2 gap-[20px] text-[16px]"
                :class="[index !== detailData.ticketList.length - 1 ? 'pb-[10px] border-b-[1px] border-[#E2E3E5]' : '']"
              >
                <div>
                  <div class="mb-[4px]">客票编号</div>
                  <div class="font-bold">{{ ticket.ticketNumber }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <!-- 备注 -->
        <MarkComponent
          @save="handleRemark"
          :remark="detailData?.remark"
        ></MarkComponent>
        <div class="border-[1px] border-[#E2E3E5] rounded-[12px] mt-[24px]">
          <div class="h-[60px] flex items-center px-[24px] box-border border-b-[1px] border-b-[E2E3E5] text-[20px]">取消政策</div>
          <div class="px-[24px] pt-[16px] pb-[20px]">
            <div
              class="flex items-center gap-[4px] text-[16px]"
              v-if="detailData?.currentRefundability"
              :class="[detailData?.currentRefundability === 'NON_REFUNDABLE' ? 'text-[#F33F3E]' : 'text-[#13AB61]']"
            >
              <img
                :src="detailData?.currentRefundability === 'NON_REFUNDABLE' ? 'https://hx-mp-res.hitrips.cn/ayh-web/disabled.png' : 'https://hx-mp-res.hitrips.cn/ayh-web/rule.png'"
                alt=""
                class="w-[16px]"
              />
              {{ RuleName[detailData?.currentRefundability as RuleCode] }}
            </div>
            <div
              class="text-[16px]"
              v-for="ruleItem in detailData?.cancelPenalties"
              :key="ruleItem.descriptions"
            >
              {{ ruleItem.descriptions }}
            </div>
          </div>
        </div>
        <OrderDetailInfo :fees="fees"></OrderDetailInfo>
      </div>
      <div class="basis-[470px] shrink-0">
        <div class="border border-[#E2E3E5] rounded-[12px] pt-[24px] px-[24px] pb-[18px]">
          <div class="flex items-stretch gap-[20px] mb-[12px]">
            <div class="basis-[82px] shrink-0 rounded-[4px] overflow-hidden">
              <Image
                :src="detailData?.hotel?.imageUrl?.['70px']?.href || 'https://hx-mp-res.hitrips.cn/ayh-web/img-empty.png'"
                fit="cover"
                width="100%"
                height="100%"
                :preview="false"
              >
                <template #loader>
                  <img
                    width="82"
                    src="https://hx-mp-res.hitrips.cn/ayh-web/img-empty.png"
                    style="filter: blur(5px)"
                  />
                </template>
              </Image>
            </div>
            <div class="flex-auto w-0">
              <div
                class="text-[16px] font-bold mb-[4px] cursor-pointer"
                @click="goHotelDetail(detailData?.propertyId)"
              >
                {{ detailData?.hotel?.name }}<icon-right />
              </div>
              <div
                class="text-[#767675] mb-[4px]"
                v-if="detailData?.hotel?.address"
              >
                {{ detailData?.hotel?.address }}
              </div>
              <div
                class="flex items-end gap-[4px]"
                v-if="detailData?.rating"
              >
                <div class="relative flex items-baseline text-[#101D36] shrink-0">
                  <div class="relative z-20 text-[20px] font-bold">{{ detailData?.rating }}</div>
                  <div class="relative z-20 ml-[3px] text-[14px]">分</div>
                  <div class="absolute bottom-[4px] right-0 left-0 h-[6px] rounded-[3px] score-bg"></div>
                </div>
              </div>
            </div>
          </div>
          <div class="text-[16px] font-bold">{{ detailData?.rooms?.[0]?.type }}</div>
          <div
            class="text-[#373D45] mb-[8px]"
            v-if="detailData?.rooms?.[0]?.bedGroups && detailData?.rooms?.[0]?.bedGroups.length > 0"
          >
            <span v-if="detailData?.rooms?.[0]?.area"> {{ detailData?.rooms?.[0]?.area }}平方米 </span>
            <span
              v-if="detailData?.rooms?.[0]?.occupancy"
              class="mx-[8px]"
            >
              |
            </span>
            <span v-if="detailData?.rooms?.[0]?.occupancy">可入住{{ detailData?.rooms?.[0]?.occupancy }}人 </span>
            <span
              v-if="detailData?.rooms?.[0]?.bedGroups && detailData?.rooms?.[0]?.bedGroups.length > 0"
              class="mx-[8px]"
            >
              |
            </span>
            <span v-if="detailData?.rooms?.[0]?.bedGroups && detailData?.rooms?.[0]?.bedGroups.length > 0">{{ detailData?.rooms?.[0]?.bedGroups?.join('、') }} </span>
          </div>
          <div class="mb-[8px]">
            <div class="text-[#757B82]">入离时间</div>
            <div>入住时间：{{ detailData?.checkIn }} 离店时间：{{ detailData?.checkOut }}</div>
          </div>
          <div class="">
            <div class="text-[#757B82]">餐食</div>
            <div>{{ detailData?.rooms?.[0]?.meals && detailData?.rooms?.[0]?.meals.length > 0 ? detailData?.rooms?.[0]?.meals.join(' ') : '无餐食' }}</div>
          </div>
          <div class="my-[12px] border-t-[1px] border-dotted border-[#D8D8D8]"></div>
          <div class="border-[1px] rounded-[12px] border-[#E2E3E5] overflow-hidden">
            <div class="border-b-[1px] border-solid border-[#E2E3E5] box-border px-[20px] h-[40px] flex items-center text-[16px] font-bold bg-[#F5F5F5]">价格明细</div>
            <div class="py-[16px] px-[20px]">
              <div class="mb-[8px]">
                <div class="flex items-baseline justify-between">
                  <div class="text-[#373D45]">
                    <div v-if="detailData?.checkOut && detailData?.checkIn">{{ detailData?.rooms!.length }}房间 X{{ dayjs(detailData.checkOut).diff(detailData.checkIn, 'day') }}晚</div>
                  </div>
                  <div class="flex items-baseline gap-[2px] text-[#373D45]">
                    <div>CNY</div>
                    <div>{{ detailData?.priceInfo?.roomRate }}</div>
                  </div>
                </div>
                <div class="flex items-baseline justify-between">
                  <div class="text-[#373D45]">
                    <div class="">每间每晚平均价</div>
                  </div>
                  <div class="flex items-baseline gap-[2px] text-[#373D45]">
                    <div>CNY</div>
                    <div>{{ detailData?.priceInfo?.roomDaysAveragePrice }}</div>
                  </div>
                </div>
                <template
                  v-for="dayItem in detailData?.priceInfo?.dayPriceDetail"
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
                  v-if="detailData?.priceInfo?.roomExclusive"
                >
                  <div class="">附加费用</div>
                  <div class="flex items-baseline gap-[2px]">
                    <div class="">CNY</div>
                    <div class="">{{ detailData?.priceInfo?.roomExclusive }}</div>
                  </div>
                </div>
              </div>

              <div class="flex items-center justify-between mb-[8px]">
                <div class="text-[16px] text-[#373D45] flex items-center gap-[4px]">
                  税费
                  <InfoModal title="税费说明"> 这些税款是支付给供应商（e.g. 酒店）的税收回收费用；详情请参阅我们的使用条款。服务费是为您提供预订服务的补偿，其中可能包括供应商收取的费用。 </InfoModal>
                </div>
                <div class="flex items-baseline gap-[2px] text-[#373D45]">
                  <div>CNY</div>
                  <div>{{ detailData?.priceInfo?.taxFee || 0 }}</div>
                </div>
              </div>
              <!-- 附加费用 -->
              <div
                class="flex items-center justify-between mb-[8px]"
                v-if="detailData?.priceInfo?.exclusive"
              >
                <div class="text-[#373D45]">附加费用</div>
                <div class="flex items-baseline gap-[2px] text-[#373D45]">
                  <div class="">CNY</div>
                  <div class="">{{ detailData?.priceInfo?.exclusive }}</div>
                </div>
              </div>
              <!-- 额外费用（酒店到店收取） -->
              <div
                class="flex items-center justify-between mb-[8px]"
                v-if="detailData?.priceInfo?.mandatoryFee"
              >
                <div class="text-[#373D45]">
                  额外费用
                  <div class="text-[#757B82] text-[12px]">到店支付</div>
                </div>
                <div class="flex items-baseline gap-[2px] text-[#373D45]">
                  <div>CNY</div>
                  <div>{{ detailData?.priceInfo?.mandatoryFee }}</div>
                </div>
              </div>
              <!-- 度假费用（酒店到店收取） -->
              <div
                class="flex items-center justify-between mb-[8px]"
                v-if="detailData?.priceInfo?.resortFee"
              >
                <div class="text-[#373D45]">
                  度假费用
                  <div class="text-[#757B82] text-[12px]">到店支付</div>
                </div>
                <div class="flex items-baseline gap-[2px] text-[#373D45]">
                  <div>CNY</div>
                  <div>{{ detailData?.priceInfo?.resortFee }}</div>
                </div>
              </div>
              <!-- 额外税款 -->
              <div
                class="flex items-center justify-between mb-[8px]"
                v-if="detailData?.priceInfo?.mandatoryTax"
              >
                <div class="text-[#373D45]">
                  额外税款
                  <div class="text-[#757B82] text-[12px]">到店支付</div>
                </div>
                <div class="flex items-baseline gap-[2px] text-[#373D45]">
                  <div>CNY</div>
                  <div>{{ detailData?.priceInfo?.mandatoryTax }}</div>
                </div>
              </div>

              <div class="my-[12px] border-t-[1px] border-dotted border-[#D8D8D8]"></div>
              <div class="flex items-center justify-between">
                <div class="text-[16px] text-[#373D45]">总价</div>
                <div class="flex items-baseline gap-[2px] text-[#F33F3E] font-bold">
                  <div class="text-[16px]">CNY</div>
                  <div class="text-[24px]">{{ detailData?.priceInfo?.propertyInclusive }}</div>
                </div>
              </div>
              <div class="text-[13px] text-[#757B82] flex justify-end mb-[8px]">含税和费用</div>
              <div class="bg-[#F5F5F5] rounded-[6px] py-[17px] px-[20px]">
                <div class="flex items-center justify-between text-[#F33F3E] mb-[7px]">
                  <div class="text-[16px] text-[#373D45]">现在付款</div>
                  <div class="flex items-baseline gap-[2px]">
                    <div class="text-[16px]">CNY</div>
                    <div class="text-[16px]">{{ detailData?.priceInfo?.paymentPrice }}</div>
                  </div>
                </div>

                <div
                  class="flex items-center justify-between"
                  v-if="typeof detailData?.priceInfo?.payOnDelivery === 'number' && detailData?.priceInfo?.payOnDelivery > 0"
                >
                  <div class="text-[16px] text-[#373D45]">到店付款</div>
                  <div class="flex items-center text-[#373D45]">
                    <div class="text-[#757B82]">{{ `（约${detailData?.priceInfo?.localPayOnDeliveryUnit}${detailData?.priceInfo?.localPayOnDelivery}）` }}</div>
                    <div class="flex items-baseline gap-[2px] text-[#373D45]">
                      <div class="text-[16px]">CNY</div>
                      <div class="text-[16px]">{{ detailData?.priceInfo?.payOnDelivery }}</div>
                    </div>
                  </div>
                </div>
                <div
                  class="flex items-center justify-end"
                  v-if="detailData?.priceInfo?.mandatoryFee"
                >
                  <div class="flex items-center text-[#757B82]">
                    <div class="text-[#757B82]">（额外费用）</div>
                    <div class="flex items-baseline gap-[2px]">
                      <div class="">CNY</div>
                      <div class="">{{ detailData?.priceInfo?.mandatoryFee }}</div>
                    </div>
                  </div>
                </div>
                <div
                  class="flex items-center justify-end"
                  v-if="detailData?.priceInfo?.resortFee"
                >
                  <div class="flex items-center text-[#757B82]">
                    <div class="text-[#757B82]">（度假费用）</div>
                    <div class="flex items-baseline gap-[2px]">
                      <div class="">CNY</div>
                      <div class="">{{ detailData?.priceInfo?.resortFee }}</div>
                    </div>
                  </div>
                </div>
                <div
                  class="flex items-center justify-end"
                  v-if="detailData?.priceInfo?.mandatoryTax"
                >
                  <div class="flex items-center text-[#757B82]">
                    <div class="text-[#757B82]">（额外税款）</div>
                    <div class="flex items-baseline gap-[2px]">
                      <div class="">CNY</div>
                      <div class="">{{ detailData?.priceInfo?.mandatoryTax }}</div>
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
          v-if="detailData?.saleScenarioPackage === 0"
        >
          <Checkbox
            default-checked
            disabled
            >我确认该价格为打包价，上述旅客已经预定出行交通，在与旅客的沟通过程中，客房预定将始终与交通预定进行捆绑报价。</Checkbox
          >
        </div>
        <div class="pt-[8px] text-[#757B82]">
          您已同意<a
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
            class="rounded-[8px] h-[56px] custom-btn text-[20px]"
            :class="[detailData?.hasSendEmail || hasSave ? 'disable-btn' : '']"
            long
            status="normal"
            @click="handleSave"
            :disabled="detailData?.hasSendEmail || hasSave"
            v-if="detailData?.status === Status.Checking || detailData?.status === Status.Completed"
          >
            保存行程收据
          </Button>
          <Button
            type="primary"
            class="rounded-[8px] h-[56px] text-[20px]"
            long
            status="danger"
            @click="handleCancel"
            :disabled="loading"
            v-if="detailData?.status === Status.Checking"
          >
            取消预定
          </Button>
        </div>
      </div>
    </div>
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
import { Modal, Button, Divider, Image, Space, Row, Col, Checkbox, Message, Spin } from '@arco-design/web-vue'
import { ref, onMounted } from 'vue'
import { Status, OrderDetailRes, RuleName, RuleCode } from '@/composable/hotel/hotel.d'
import { useHotel } from '@/composable/hotel/hotel'
import InfoModal from '@/components/hotel/info-modal.vue'
import OrderDetailInfo from '@/components/hotel/order-detail-info.vue'
import dayjs from 'dayjs'
import { scrollInjectionKey } from '@/composable/keys'
import MarkComponent from './components/mark.vue'

const { getOrderDetail, cancelOrder, saveDocument, OrderRemark } = useHotel()
const route = useRoute()
const scrollRef = inject(scrollInjectionKey)
const router = useRouter()

const visible = ref(false)
const loading = ref(false)
const detailData = ref<OrderDetailRes>()
const fees = computed(() => {
  const newFees = detailData.value?.reservationMustRead?.fees || {}
  const knowBeforeYouGo = detailData.value?.reservationMustRead?.policies?.knowBeforeYouGo
  return {
    ...newFees,
    generals: detailData.value?.general,
    knowBeforeYouGo,
  }
})

const getOrderStatusName = (status?: Status) => {
  switch (status) {
    case Status.Canceled:
      return '已取消'
    case Status.Checking:
      return '待出行'
    case Status.Completed:
      return '已完成'
    case Status.Confirming:
      return '待确认'
    case Status.Paying:
      return '支付中'
    default:
      return ''
  }
}
const getOrderDesc = (status?: Status) => {
  switch (status) {
    case Status.Canceled:
      return '酒店已同意取消全部房间订单'
    case Status.Checking:
      return '酒店已确认订单'
    case Status.Completed:
      return '订单已完成行程履约'
    case Status.Confirming:
      return '订单正在确认中，请耐心等待...'
    default:
      return ''
  }
}

// const getRefundStatusName = (status: RefundStatus) => {
//   switch (status) {
//     case RefundStatus.Refunded:
//       return '已退款'
//     case RefundStatus.Refundfailed:
//       return '退款失败'
//     case RefundStatus.Refunding:
//       return '退款中'
//     case RefundStatus.Unrefund:
//       return '未退款'
//   }
// }

const getDetail = () => {
  getOrderDetail(route.query.orderId as string).then((res) => {
    detailData.value = res.data
    ;(scrollRef as any).value.scrollTo({ top: 0 })
  })
}

onMounted(() => {
  getDetail()
})

const getAge = (ages: number[]) => {
  return ages.map((age) => `${age}岁`).join('、')
}

const goOrderList = () => {
  router.push({
    path: '/personal-center/order-center',
  })
}

const handleCancel = () => {
  Modal.confirm({
    title: '确认取消预订？',
    content: `取消预订可能会根据取消政策中规定扣除对应费用，请谨慎操作`,
    onOk() {
      loading.value = true
      visible.value = true
      cancelOrder({
        orderId: route.query.orderId as string,
      })
        .then((res) => {
          Message.success('取消成功')
          getDetail()
        })
        .finally(() => {
          loading.value = false
          visible.value = false
        })
    },
  })
}

const hasSave = ref(false)
const handleSave = () => {
  hasSave.value = true
  visible.value = true
  saveDocument({ orderId: route.query.orderId as string })
    .then((res) => {
      Message.success('保存成功，请关注邮箱')
    })
    .finally(() => {
      visible.value = false
    })
}

const goHotelDetail = (hotelId?: string) => {
  router.push({
    path: '/hotel/hotel-detail',
    query: {
      id: hotelId,
    },
  })
}

const handleRemark = (value?: string) => {
  OrderRemark({
    orderId: route.query.orderId as string,
    remark: value,
  }).then((res) => {
    Message.success('备注修改成功')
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

:deep(.custom-btn.arco-btn) {
  background-color: #373d45;
  color: #fff;
  &.disable-btn {
    opacity: 0.8;
  }
  &:hover {
    opacity: 0.8;
  }
}
</style>
