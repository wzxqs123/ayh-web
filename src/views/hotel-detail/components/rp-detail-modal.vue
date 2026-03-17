<template>
  <div
    @click="handleClick"
    class="cursor-pointer"
  >
    <slot></slot>
  </div>
  <Modal
    v-model:visible="visible"
    @ok="handleOk"
    @cancel="handleCancel"
    hide-title
    :footer="false"
    :width="1200"
    modal-class="rounded-[20px] p-[16px] select-none"
  >
    <div
      class="absolute top-0 right-0 cursor-pointer"
      @click="visible = false"
    >
      <Image
        src="https://hx-mp-res.hitrips.cn/ayh-web/closeBtn.png"
        fit="cover"
        width="30px"
        height="30px"
        :preview="false"
        class="shrink-0"
      >
      </Image>
    </div>
    <div class="relative">
      <div class="flex justify-between gap-[24px]">
        <div
          class="basis-[608px] overflow-hidden"
          v-if="props.imageLists.length > 0"
        >
          <div class="w-[608px] h-[468px] rounded-[10px] mb-[10px] relative overflow-hidden">
            <Image
              :src="props.imageLists[currentImage]?.links?.['1000px']?.href || 'https://hx-mp-res.hitrips.cn/ayh-web/img-empty.png'"
              fit="cover"
              width="608px"
              height="468px"
              class="rounded-[10px] shrink-0"
              :preview="false"
            >
              <template #loader>
                <div class="loader-animate"></div>
              </template>
            </Image>
            <div
              class="w-[36px] h-[36px] bg-white rounded-full absolute left-[20px] top-1/2 -translate-y-1/2 flex items-center justify-center cursor-pointer hover:bg-[#00D7E5] hover:text-[#fff]"
              @click="prevImage"
            >
              <icon-left />
            </div>
            <div
              class="w-[36px] h-[36px] bg-white rounded-full absolute right-[20px] top-1/2 -translate-y-1/2 flex items-center justify-center cursor-pointer hover:bg-[#00D7E5] hover:text-[#fff]"
              @click="nextImage"
            >
              <icon-right />
            </div>
          </div>
          <Scrollbar
            ref="scrollRef"
            style="overflow: auto"
          >
            <Space :size="10">
              <div
                v-for="(item, index) in props.imageLists"
                :key="item?.links?.['200px']?.href"
                class="w-[165px] h-[110px] overflow-hidden border-[#00D7E5] border-solid rounded-[10px] basis-[165px] shrink-0 cursor-pointer"
                :class="[currentImage === index ? 'border-[2px]' : 'hover:border-[2px]']"
              >
                <Image
                  :src="item?.links?.['200px']?.href"
                  fit="cover"
                  width="100%"
                  height="100%"
                  :preview="false"
                  @click="imageClick(index)"
                >
                  <template #loader>
                    <div class="loader-animate"></div>
                  </template>
                </Image>
              </div>
            </Space>
          </Scrollbar>
        </div>
        <div
          class="basis-[608px] h-[588px] w-[608px] rounded-[10px] overflow-hidden"
          v-else
        >
          <Image
            src="https://hx-mp-res.hitrips.cn/ayh-web/img-empty.png"
            fit="cover"
            width="100%"
            height="100%"
            :preview="false"
            class="shrink-0"
          />
        </div>
        <div class="flex-1">
          <Scrollbar
            class="h-full"
            style="height: 594px; overflow-y: auto; padding-right: 12px"
          >
            <div class="text-[24px] font-[700] leading-[34px] mb-[20px]">
              {{ roomDetail.roomName }}
            </div>

            <div class="grid grid-cols-[auto_auto_auto] gap-y-[16px] grid-flow-row-dense">
              <div
                class="flex items-center"
                v-if="roomDetail.area?.squareMeters"
              >
                <Image
                  src="https://hx-mp-res.hitrips.cn/ayh-web/area.png"
                  fit="cover"
                  width="20px"
                  height="20px"
                  :preview="false"
                  class="shrink-0"
                />
                <div class="ml-[10px]">{{ roomDetail.area?.squareMeters }}</div>
              </div>
              <!-- wifi -->
              <div class="flex items-center">
                <Image
                  :src="getFacility(roomDetail.amenityList || [], ['FREE_WIFI', 'WIFI']) ? 'https://hx-mp-res.hitrips.cn/ayh-web/wifi-square.png' : 'https://hx-mp-res.hitrips.cn/ayh-web/no-wifi.png'"
                  fit="cover"
                  width="20px"
                  height="20px"
                  :preview="false"
                  class="shrink-0"
                />
                <div class="ml-[10px]">
                  {{ getFacility(roomDetail.amenityList || [], ['FREE_WIFI', 'WIFI']) || '无wifi' }}
                </div>
              </div>
              <div
                class="flex items-center"
                v-if="props.floor"
              >
                <Image
                  src="https://hx-mp-res.hitrips.cn/ayh-web/floor.png"
                  fit="cover"
                  width="20px"
                  height="20px"
                  :preview="false"
                  class="shrink-0"
                />
                <div class="ml-[10px]">{{ props.floor }}层</div>
              </div>
            </div>
            <Divider :margin="26" />
            <Space
              direction="vertical"
              fill
              :size="16"
            >
              <div
                class="flex items-center"
                v-if="roomDetail.occupancy?.total"
              >
                <Image
                  src="https://hx-mp-res.hitrips.cn/ayh-web/user-square.png"
                  fit="fill"
                  width="20px"
                  height="20px"
                  :preview="false"
                  class="shrink-0"
                />
                <div class="ml-[10px]">可入住{{ roomDetail.occupancy.total }}</div>
              </div>
              <div
                class="flex items-start"
                v-if="roomDetail.bedGroupsConfigList && roomDetail.bedGroupsConfigList.length > 0"
              >
                <Image
                  src="https://hx-mp-res.hitrips.cn/ayh-web/slider.png"
                  fit="fill"
                  width="20px"
                  height="20px"
                  :preview="false"
                  class="shrink-0"
                />
                <div class="ml-[10px]">
                  {{ getBed(roomDetail.bedGroupsConfigList) }}
                </div>
              </div>
              <div
                class="flex items-center"
                v-if="getBreakfast(rpDetail.breakfastAmenities || [])"
              >
                <Image
                  src="https://hx-mp-res.hitrips.cn/ayh-web/breakfast.png"
                  fit="fill"
                  width="20px"
                  height="20px"
                  :preview="false"
                  class="shrink-0"
                >
                  <template #loader>
                    <div class="loader-animate"></div>
                  </template>
                </Image>
                <div class="ml-[10px]">
                  {{ getBreakfast(rpDetail.breakfastAmenities || []) }}
                </div>
              </div>
              <div
                class="flex items-center"
                v-for="promotion in getYouHu(rpDetail.amenities, rpDetail.promotions)"
                :key="promotion"
              >
                <img
                  src="https://hx-mp-res.hitrips.cn/ayh-web/fuli.png"
                  alt=""
                  class="w-[20px] shrink-0"
                />
                <div class="ml-[10px]">
                  {{ promotion }}
                </div>
              </div>
            </Space>
            <Divider :margin="26" />
            <div class="text-[18px] font-bold mb-[18px]">政策与服务</div>
            <div class="flex items-start gap-[12px] mb-[20px]">
              <div class="text-[#373D45] text-[16px] font-[700] basis-[100px] shrink-0">取消规则</div>
              <div class="flex-auto w-0">
                <div
                  class="flex items-center gap-[4px] text-[16px] mb-[5px]"
                  :class="[props.rpDetail?.currentRefundability === 'NON_REFUNDABLE' ? 'text-[#F33F3E]' : 'text-[#13AB61]']"
                  v-if="props.rpDetail?.currentRefundability"
                >
                  <img
                    :src="props.rpDetail?.currentRefundability === 'NON_REFUNDABLE' ? 'https://hx-mp-res.hitrips.cn/ayh-web/disabled.png' : 'https://hx-mp-res.hitrips.cn/ayh-web/rule.png'"
                    alt=""
                    class="w-[18px]"
                  />
                  {{ RuleName[props.rpDetail?.currentRefundability as RuleCode] }}
                </div>
                <div
                  class="flex items-start gap-[12px]"
                  v-for="ruleItem in props.rpDetail?.refundableList"
                  :key="ruleItem.descriptions"
                >
                  <div class="h-[22px] flex items-center">
                    <div class="w-[4px] h-[4px] rounded-full bg-[#757B82]"></div>
                  </div>
                  <span class="text-[#757B82] text-[16px] leading-[22px]">{{ ruleItem.descriptions }}</span>
                </div>
              </div>
            </div>
            <div
              class="flex items-start gap-[12px] mb-[20px]"
              v-if="props.policies?.checkin?.beginTime || props.policies?.checkin?.instructions || props.policies?.checkin?.minAge"
            >
              <div class="text-[#373D45] text-[16px] font-[700] basis-[100px] shrink-0">入住</div>
              <div class="flex-auto w-0 text-[16px] text-[#757B82]">
                <div v-if="props.policies?.checkin?.beginTime">开始办理入住：{{ props.policies?.checkin?.beginTime || '-' }}；停止办理入住：{{ props.policies?.checkin?.endTime || '-' }}</div>
                <DynamicHtml
                  :html="props.policies?.checkin?.instructions"
                  v-if="props.policies?.checkin?.instructions"
                ></DynamicHtml>
                <div v-if="typeof props.policies?.checkin?.minAge === 'number'">住客需年满{{ props.policies?.checkin?.minAge }}岁</div>
              </div>
            </div>
            <div
              class="flex items-start gap-[12px] mb-[20px]"
              v-if="props.policies?.checkout?.time || props.policies?.checkout?.instructions"
            >
              <div class="text-[#373D45] text-[16px] font-[700] basis-[100px] shrink-0">退房</div>
              <div class="flex-auto w-0 text-[16px] text-[#757B82]">
                <div v-if="props.policies?.checkout?.time">{{ props.policies?.checkout?.time || '-' }}之前退房</div>
                <DynamicHtml
                  :html="props.policies?.checkout?.instructions"
                  v-if="props.policies?.checkout?.instructions"
                ></DynamicHtml>
              </div>
            </div>
            <div
              class="flex items-start gap-[12px] mb-[20px]"
              v-if="props.policies?.specialInstructions"
            >
              <div class="text-[#373D45] text-[16px] font-[700] basis-[100px] shrink-0">特别入住说明</div>
              <div class="flex-auto w-0 text-[16px] text-[#757B82]">
                {{ props.policies?.specialInstructions }}
              </div>
            </div>
            <div
              class="flex items-start gap-[12px] mb-[20px]"
              v-if="props.policies?.accessMethod"
            >
              <div class="text-[#373D45] text-[16px] font-[700] basis-[100px] shrink-0">进入方式</div>
              <div class="flex-auto w-0 text-[16px] text-[#757B82]">
                {{ props.policies?.accessMethod }}
              </div>
            </div>
            <div
              class="flex items-start gap-[12px] mb-[20px]"
              v-if="props.policies?.pets"
            >
              <div class="text-[#373D45] text-[16px] font-[700] basis-[100px] shrink-0">宠物</div>
              <div class="flex-auto w-0 text-[16px] text-[#757B82]">
                <div
                  v-for="item in props.policies.pets"
                  :key="item"
                >
                  {{ item }}
                </div>
              </div>
            </div>
            <div
              class="flex items-start gap-[12px] mb-[20px]"
              v-if="props.policies?.childrenPolicy"
            >
              <div class="text-[#373D45] text-[16px] font-[700] basis-[100px] shrink-0">宠物</div>
              <div class="flex-auto w-0 text-[16px] text-[#757B82]">
                {{ props.policies.childrenPolicy }}
              </div>
            </div>
            <Divider :margin="26" />
            <div class="text-[18px] font-bold mb-[18px]">重要信息</div>
            <div
              class="flex items-start gap-[12px] mb-[20px]"
              v-if="props.fees?.mandatory"
            >
              <div class="text-[#373D45] text-[16px] font-[700] basis-[100px] shrink-0">费用</div>
              <div class="flex-auto w-0 text-[16px] text-[#757B82]">
                <DynamicHtml :html="props?.fees?.mandatory"></DynamicHtml>
              </div>
            </div>
            <div
              class="flex items-start gap-[12px] mb-[20px]"
              v-if="props.fees?.optional"
            >
              <div class="text-[#373D45] text-[16px] font-[700] basis-[100px] shrink-0">其他项目</div>
              <div class="flex-auto w-0 text-[16px] text-[#757B82]">
                <DynamicHtml :html="props?.fees?.optional"></DynamicHtml>
              </div>
            </div>
            <div
              class="flex items-start gap-[12px] mb-[20px]"
              v-if="props.fees?.knowBeforeYouGo"
            >
              <div class="text-[#373D45] text-[16px] font-[700] basis-[100px] shrink-0">您需知道</div>
              <div class="flex-auto w-0 text-[16px] text-[#757B82]">
                <DynamicHtml :html="props?.fees?.knowBeforeYouGo"></DynamicHtml>
              </div>
            </div>
            <div
              class="flex items-start gap-[12px] mb-[20px]"
              v-if="props?.fees?.generals && props?.fees?.generals.length > 0"
            >
              <div class="text-[#373D45] text-[16px] font-[700] basis-[100px] shrink-0">其他注意事项</div>
              <div class="flex-auto w-0 text-[16px] text-[#757B82]">
                <div
                  v-for="item in props?.fees?.generals"
                  :key="item"
                >
                  {{ item }}
                </div>
              </div>
            </div>
            <Divider :margin="26" />
            <div
              v-for="item in roomDetail.amenityList"
              :key="item.amenityCategoriesName"
            >
              <div class="text-[#2F2F2F] text-[18px] font-[700] mb-[12px]">{{ item.amenityCategoriesName }}</div>
              <div class="bg-[#F8F8FA] py-[16px] px-[10px] rounded-[10px] grid grid-cols-2 gap-[8px] mb-[14px]">
                <div
                  class="flex items-center pl-[10px]"
                  v-for="facilityItem in item.nameList"
                  :key="facilityItem"
                >
                  <span class="inline-block w-[4px] h-[4px] bg-[#333] mr-[20px] rounded-full"></span>
                  {{ facilityItem }}
                </div>
              </div>
            </div>
            <div>
              <div class="text-[#2F2F2F] text-[18px] font-[700] mb-[18px]">房费明细</div>
              <div class="bg-[#F8F8FA] py-[12px] px-[30px] rounded-[10px]">
                <div class="flex items-center justify-between mb-[8px]">
                  <div class="text-[16px]">总价<span class="text-[#767675]">(含税/费)</span></div>
                  <div class="text-[16px]">
                    <span class="text-[#767675] mr-[4px]">{{ `${props.day}晚${props.roomLength}间` }}</span>
                    <span class="text-[#FA5151]">CNY{{ props.rpDetail?.totalPrice }}</span>
                  </div>
                </div>
                <div class="flex items-center justify-between text-[#767675]">
                  <div class="text-[16px]">每间每晚平均价格</div>
                  <div class="text-[16px]">CNY{{ props.rpDetail?.roomDaysAveragePrice }}</div>
                </div>
              </div>
            </div>
          </Scrollbar>
        </div>
      </div>
    </div>
  </Modal>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Modal, Image, Space, Scrollbar, Divider } from '@arco-design/web-vue'
import { HotelRoomInfoVO, ImageVO, HotelRoomBedGroupsVO, HotelAmenitiesVO, HotelRoomRatePriceVO, HotelFeesVO, HotelPoliciesVO, RuleName, RuleCode } from '@/composable/hotel/hotel.d'
import DynamicHtml from '@/components/dynamic-html.vue'
import DOMPurify from 'dompurify'

const props = defineProps<{
  imageLists: ImageVO[]
  roomDetail: HotelRoomInfoVO
  rpDetail: HotelRoomRatePriceVO
  floor?: string
  day?: number
  roomLength?: number
  fees?: HotelFeesVO
  policies?: HotelPoliciesVO
}>()

const scrollRef = ref()
const visible = ref(false)
const currentImage = ref(0)

const getFacility = (arr: HotelAmenitiesVO[], id: string[]) => {
  return arr.find((item) => id.includes(item.amenityCategoriesEnum as string))?.nameList?.[0]
}
const getBreakfast = (breakfastStr: string[]) => {
  return breakfastStr && breakfastStr.length > 0 ? breakfastStr.join('、') : '无餐食'
}

const getYouHu = (amenities?: string[], promotions?: string[]) => {
  if (amenities) {
    if (promotions) {
      return amenities.concat(promotions)
    } else {
      return amenities
    }
  }
  return []
}

const handleClick = () => {
  visible.value = true
}
const handleOk = () => {
  visible.value = false
}
const handleCancel = () => {
  visible.value = false
}

const getBed = (bed: HotelRoomBedGroupsVO[]) => {
  return bed?.map((item) => item.description).join('或')
}

const imageClick = (index: number) => {
  scrollRef.value.scrollLeft(index * 175)
  currentImage.value = index
}
const prevImage = () => {
  if (currentImage.value === 0) {
    currentImage.value = props.imageLists.length - 1
    scrollRef.value.scrollLeft(props.imageLists.length * 175)
  } else {
    currentImage.value -= 1
    scrollRef.value.scrollLeft(currentImage.value * 175)
  }
}
const nextImage = () => {
  if (currentImage.value === props.imageLists.length - 1) {
    currentImage.value = 0
    scrollRef.value.scrollLeft(0)
  } else {
    currentImage.value += 1
    scrollRef.value.scrollLeft(currentImage.value * 175)
  }
}
</script>
