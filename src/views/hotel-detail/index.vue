<template>
  <div
    class="w-[1440px] mx-auto bg-[#fff] pt-[70px]"
    style="min-height: calc(100vh - 332px)"
  >
    <div>
      <div class="mb-[26px] mt-[24px]">
        <div class="flex items-center gap-[12px] mb-[4px]">
          <div class="text-[24px] font-bold leading-[34px]">
            {{ detailData?.hotelInfo?.name }}
          </div>
          <div
            class="shrink-0"
            v-if="detailData?.hotelInfo?.starRating"
          >
            <Rate
              class="text-[18px]"
              :model-value="Number(detailData?.hotelInfo?.starRating)"
              allow-half
              readonly
            ></Rate>
          </div>
        </div>
        <div
          class="text-[16px] text-[#767675] flex items-center gap-[10px] mb-[4px]"
          v-if="detailData?.hotelInfo?.address"
        >
          <span>{{ detailData?.hotelInfo?.address }}</span>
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
      <div class="flex items-stretch h-[422px] gap-[10px] rounded-[12px] overflow-hidden mb-[24px]">
        <div class="basis-[720px] shrink-0">
          <Image
            :src="detailData?.hotelInfo?.image?.links?.['1000px']?.href || 'https://hx-mp-res.hitrips.cn/ayh-web/img-preview.png'"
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

        <div class="grid grid-rows-2 grid-flow-col gap-[10px]">
          <div
            class="w-[350px] h-[206px] overflow-hidden relative"
            v-for="(item, index) in hotelImages.slice(0, 4)"
            :key="item.links?.['350px'].href"
          >
            <Image
              :src="item.links?.['350px'].href || 'https://hx-mp-res.hitrips.cn/ayh-web/img-empty.png'"
              fit="cover"
              width="100%"
              height="100%"
              :preview="false"
            >
              <template #loader>
                <div class="loader-animate"></div>
              </template>
            </Image>
            <!-- 查看更多 -->

            <template v-if="hotelImages.length > 4 && index === hotelImages.slice(0, 4).length - 1">
              <CategoryPhotoWallModal :hotelImages="detailData?.hotelInfo?.imageList || []">
                <div class="absolute top-0 left-0 right-0 bottom-0 bg-black/30 backdrop-blur-[5px] text-[#fff] text-[20px] flex items-center justify-center cursor-pointer">查看全部图片</div>
              </CategoryPhotoWallModal>
            </template>
          </div>
        </div>
      </div>

      <div class="relative z-10 pb-[60px]">
        <!-- 时间选择 -->
        <div class="h-[80px]">
          <div
            v-if="useStore.scrollTopNum < 720"
            class="flex items-center gap-[30px]"
          >
            <RangePicker
              v-model="dataTime"
              position="bottom"
              :disabled-date="(current: string | number | Date | dayjs.Dayjs | null | undefined) => dayjs(current).isBefore(dayjs().subtract(1, 'day')) || dayjs(current).isAfter(dayjs().add(1, 'year'))"
              @change="(value) => handleTimeChange(value as string[])"
            >
              <div class="flex items-center gap-[12px] px-[24px] py-[8px] h-[56px] border border-[#B4B8BD] rounded-[12px] w-[520px] cursor-pointer">
                <img
                  src="https://hx-mp-res.hitrips.cn/ayh-web/date.png"
                  alt=""
                  class="w-[24px] shrink-0"
                />
                <div class="flex-auto flex flex-col justify-between">
                  <div class="text-[#373D45] text-[12px]">日期</div>
                  <div class="h=[22px] leading-[22px] text-[#07080A]">{{ searchInfo.startTimeStr }}-{{ searchInfo.endTimeStr }}</div>
                </div>
              </div>
            </RangePicker>
            <div
              v-if="isDeactivated"
              class="h-[56px] rounded-[12px] w-[520px] overflow-hidden px-[24px] py-[8px] flex items-center border border-[#B4B8BD] gap-[12px]"
            >
              <img
                src="https://hx-mp-res.hitrips.cn/ayh-web/people.png"
                alt=""
                class="w-[24px] shrink-0"
              />
              <div class="flex-auto flex flex-col justify-between">
                <div class="text-[#373D45] text-[12px]">旅客</div>
                <PeopleChoose
                  :customerRoomList="searchInfo.customerRoomList"
                  @save="handlePeopleSave"
                ></PeopleChoose>
              </div>
            </div>
          </div>
        </div>
        <!-- 房型 -->
        <div class="bg-white rounded-[20px] relative">
          <div
            id="roomId"
            class="absolute -top-[170px]"
          ></div>
          <!-- 分类 -->
          <div class="mb-[8px]">
            <CategoryCheck
              :category="category"
              v-model="radioValue"
              @onTapChange="onTapChange"
            ></CategoryCheck>
          </div>
          <!-- 房型列表 -->
          <template v-if="!rpLoading">
            <div
              class="border border-[#E2E3E5] p-[24px] rounded-[12px] flex items-start gap-[24px] mb-[24px]"
              v-for="room in showMoreRoom ? detailData?.roomList : detailData?.roomList?.slice(0, detailData.showRoomLength)"
              :key="room.roomId"
            >
              <div class="basis-[280px] shrink-0">
                <div class="w-full h-[180px] overflow-hidden rounded-[12px] mb-[16px]">
                  <Image
                    :src="room.image?.links?.['350px']?.href || 'https://hx-mp-res.hitrips.cn/ayh-web/img-empty.png'"
                    fit="cover"
                    width="100%"
                    height="100%"
                    class="hotel-img"
                    :preview="false"
                  >
                    <template #loader>
                      <div class="loader-animate"></div>
                    </template>
                  </Image>
                </div>
                <div class="text-[20px] leading-[28px] font-[600] mb-[8px] break-all">
                  {{ room.roomName }}
                </div>
                <div
                  class="flex items-center gap-[12px] mb-[8px]"
                  v-if="room.area?.squareMeters"
                >
                  <img
                    src="https://hx-mp-res.hitrips.cn/ayh-web/area.png"
                    alt=""
                    class="w-[24px]"
                  />
                  {{ room.area.squareMeters }}
                </div>
                <div
                  class="flex items-center gap-[12px] mb-[8px]"
                  v-if="room.occupancy?.total"
                >
                  <img
                    src="https://hx-mp-res.hitrips.cn/ayh-web/user-square.png"
                    alt=""
                    class="w-[24px]"
                  />
                  可入住{{ room.occupancy.total }}
                </div>
                <div
                  class="flex items-start gap-[12px] mb-[8px]"
                  v-if="room.bedGroupsConfigList && room.bedGroupsConfigList.length > 0"
                >
                  <img
                    src="https://hx-mp-res.hitrips.cn/ayh-web/slider.png"
                    alt=""
                    class="h-[24px]"
                  />
                  <div class="leading-[24px]">
                    {{ getBed(room.bedGroupsConfigList) }}
                  </div>
                </div>
                <RoomDetailModal
                  :imageLists="room.imageList || []"
                  :roomDetail="room"
                  :floor="detailData?.hotelInfo?.floor"
                  :fees="detailData?.fees"
                  :policies="detailData?.policies"
                >
                  <div class="text-[rgb(var(--arcoblue-6))] flex items-center gap-[4px] cursor-pointer">房间详情<icon-right /></div>
                </RoomDetailModal>
              </div>
              <!-- opacity-70 满房要设置 -->
              <div
                class="flex-auto w-0 flex flex-col gap-[12px]"
                v-if="room.ratePlanList?.length > 0"
              >
                <div
                  :class="[rpItem.status === 1 ? 'opacity-70' : '']"
                  v-for="rpItem in room.hasShowNoBooking ? room.ratePlanList : room.ratePlanList?.slice(0, room.showRateLength)"
                  :key="`${rpItem.reteId}-${rpItem.saleScenarioPackage}`"
                >
                  <div class="bg-[#F5F5F5] rounded-[12px] px-[24px] py-[20px] min-h-[140px] gap-[20px] flex items-center justify-between">
                    <div class="flex flex-col gap-[8px]">
                      <div class="flex items-center gap-[12px]">
                        <img
                          src="https://hx-mp-res.hitrips.cn/ayh-web/breakfast.png"
                          alt=""
                          class="w-[20px]"
                        />
                        <div>
                          <RpDetailModal
                            :imageLists="room.imageList || []"
                            :roomDetail="room"
                            :rpDetail="rpItem"
                            :floor="detailData?.hotelInfo?.floor"
                            :day="day"
                            :roomLength="searchInfo?.customerRoomList?.length || 0"
                            :fees="detailData?.fees"
                            :policies="detailData?.policies"
                          >
                            {{ rpItem.breakfastAmenities && rpItem.breakfastAmenities.length > 0 ? '有早餐' : '无早餐' }}<icon-right />
                          </RpDetailModal>
                        </div>
                      </div>
                      <div class="flex gap-[12px]">
                        <div class="flex items-end h-[24px] shrink-0">
                          <img
                            :src="rpItem?.currentRefundability === 'NON_REFUNDABLE' ? 'https://hx-mp-res.hitrips.cn/ayh-web/non-cancel.png' : 'https://hx-mp-res.hitrips.cn/ayh-web/limited-cancel.png'"
                            alt=""
                            class="w-[20px] h-[20px]"
                          />
                        </div>
                        <div class="flex flex-col">
                          <div
                            v-if="rpItem?.currentRefundability"
                            class="text-[16px] leading-[24px]"
                            :class="[rpItem?.currentRefundability === 'NON_REFUNDABLE' ? 'text-[#F33F3E]' : 'text-[#13AB61]']"
                          >
                            {{ RuleName[rpItem?.currentRefundability as RuleCode] }}
                          </div>
                          <div
                            v-for="ruleItem in rpItem?.refundableList"
                            :key="ruleItem.descriptions"
                          >
                            <span :class="[rpItem?.currentRefundability === 'NON_REFUNDABLE' ? 'text-[#F33F3E]' : 'text-[#13AB61]']">
                              {{ ruleItem.descriptions }}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div
                        class="flex items-start gap-[12px]"
                        v-if="getYouHu(rpItem.amenities, rpItem.promotions)"
                      >
                        <div class="flex items-end h-[22px] shrink-0">
                          <img
                            src="https://hx-mp-res.hitrips.cn/ayh-web/fuli.png"
                            alt=""
                            class="w-[20px]"
                          />
                        </div>
                        <span class="leading-[22px]">{{ getYouHu(rpItem.amenities, rpItem.promotions) }}</span>
                      </div>
                    </div>
                    <div class="flex items-center gap-[24px] shrink-0">
                      <div
                        class="flex items-center gap-[12px]"
                        v-if="rpItem.status === 0"
                      >
                        <div
                          class="border border-[#F33F3E] bg-[rgba(243,63,62,0.2)] rounded-[3px] px-[8px] text-[#F33F3E] h-[30px] leading-[30px] shrink-0"
                          v-if="rpItem.saleScenarioPackage === 0"
                        >
                          打包价
                        </div>
                        <div class="flex flex-col items-end">
                          <div class="text-[#FF4222] font-[700] flex items-baseline">
                            <span class="text-[16px]">CNY</span>
                            <span class="text-[24px]"> {{ rpItem.lowPrice }}</span>
                            <span class="text-[14px] font-normal">起</span>
                          </div>
                          <div class="text-[16px] text-[#373D45]">总价CNY{{ rpItem.totalPrice }}</div>
                          <div class="text-[#757B82]">(含税/费)</div>
                        </div>
                      </div>
                      <Button
                        class="h-[50px] w-[96px] rounded-[6px]"
                        type="primary"
                        :disabled="rpItem.status === 1"
                        @click="handleReserve(rpItem, room.roomId!, room.roomName!)"
                      >
                        {{ rpItem.status === 0 ? '预定' : '满房' }}
                      </Button>
                    </div>
                  </div>
                </div>
                <div
                  class="text-[#3872E4] flex items-center justify-center text-[16px] cursor-pointer gap-[4px]"
                  @click="room.hasShowNoBooking = !room.hasShowNoBooking"
                  v-if="room.hasHideRate"
                >
                  {{ room.hasShowNoBooking ? '收起' : '展开' }}全部
                  <icon-down v-if="!room.hasShowNoBooking" />
                  <icon-up v-else />
                </div>
              </div>
              <div
                v-else
                class="bg-[#F5F5F5] h-[160px] flex-auto w-0 flex flex-col items-center justify-center rounded-[12px]"
              >
                <img
                  src="https://hx-mp-res.hitrips.cn/ayh-web/empty.png"
                  alt=""
                  width="96"
                />
                <div class="text-[#999A9F] mt-[8px]">该时间已售罄，请更换时间或重新查询</div>
              </div>
            </div>
          </template>
          <div
            v-if="rpLoading"
            class="flex items-center justify-center pt-[50px]"
          >
            <Spin dot></Spin>
          </div>
          <div
            class="border-[1px] border-[#E2E3E5] rounded-[12px] flex items-center justify-center gap-[4px] h-[56px] text-[#3872E4] text-[16px] cursor-pointer"
            @click="showMoreRoom = !showMoreRoom"
            v-if="detailData?.roomList && detailData?.roomList?.length > 0 && detailData?.hasHideRoom && !rpLoading"
          >
            {{ showMoreRoom ? '隐藏' : '显示' }}其余房型
            <icon-down v-if="!showMoreRoom" />
            <icon-up v-else />
          </div>
          <div
            v-if="detailData?.roomList?.length === 0 && !rpLoading"
            class="flex flex-col items-center py-[60px]"
          >
            <img
              src="https://hx-mp-res.hitrips.cn/ayh-web/empty.png"
              alt=""
              width="206"
            />
            <div class="text[20px] text-[#767675] mt-[18px]">该时间已售罄，请更换时间或酒店查询</div>
          </div>
        </div>
        <!-- 酒店介绍、政策、设施 -->
        <div class="mt-[24px]">
          <!-- 酒店介绍 -->
          <div class="flex items-center mb-[24px] relative overflow-hidden">
            <div
              id="introduceId"
              class="absolute -top-[250px]"
            ></div>
            <div class="text-[22px] font-[700]">住宿简介</div>
          </div>
          <div class="px-[24px] text-[#373D45]">
            <Space
              direction="vertical"
              fill
              :size="0"
            >
              <template #split>
                <Divider :margin="24" />
              </template>
              <Row v-if="detailData?.descriptions?.location">
                <Col
                  flex="300px"
                  class="font-[700] text-[16px]"
                  >酒店描述</Col
                >
                <Col
                  flex="auto"
                  class="text-[16px] w-0"
                >
                  <pre>{{ detailData?.descriptions?.location }}</pre>
                </Col>
              </Row>
              <Row v-if="detailData?.descriptions?.amenities">
                <Col
                  flex="300px"
                  class="font-[700] text-[16px]"
                  >此酒店提供的其他礼遇包括</Col
                >
                <Col
                  flex="auto"
                  class="text-[16px] w-0"
                >
                  {{ detailData?.descriptions?.amenities }}
                </Col>
              </Row>
              <Row v-if="detailData?.descriptions?.rooms">
                <Col
                  flex="300px"
                  class="font-[700] text-[16px]"
                  >客房特色</Col
                >
                <Col
                  flex="auto"
                  class="text-[16px] w-0"
                >
                  {{ detailData?.descriptions?.rooms }}
                </Col>
              </Row>
              <Row v-if="detailData?.descriptions?.businessAmenities">
                <Col
                  flex="300px"
                  class="font-[700] text-[16px]"
                  >其他的设施/服务还包括</Col
                >
                <Col
                  flex="auto"
                  class="text-[16px] w-0"
                >
                  {{ detailData?.descriptions?.businessAmenities || '-' }}
                </Col>
              </Row>
            </Space>
          </div>
          <Divider :margin="24" />
          <!-- 订房必读 -->
          <div class="flex items-center mb-[24px] relative">
            <div
              id="policyId"
              class="absolute -top-[250px]"
            ></div>
            <div class="text-[22px] font-[700]">政策</div>
          </div>
          <div class="px-[24px] text-[#373D45]">
            <Space
              direction="vertical"
              fill
              :size="0"
            >
              <template #split>
                <Divider :margin="24" />
              </template>
              <Row v-if="detailData?.policies?.checkin?.beginTime || detailData?.policies?.checkin?.instructions || detailData?.policies?.checkin?.minAge">
                <Col
                  flex="300px"
                  class="font-[700] text-[16px]"
                  >入住</Col
                >
                <Col
                  flex="auto"
                  class="text-[16px] w-0"
                >
                  <div v-if="detailData?.policies?.checkin?.beginTime">开始办理入住：{{ detailData?.policies?.checkin?.beginTime || '-' }}；停止办理入住：{{ detailData?.policies?.checkin?.endTime || '-' }}</div>

                  <DynamicHtml
                    :html="detailData?.policies?.checkin?.instructions"
                    v-if="detailData?.policies?.checkin?.instructions"
                  ></DynamicHtml>
                  <div v-if="typeof detailData?.policies?.checkin?.minAge === 'number'">住客需年满{{ detailData?.policies?.checkin?.minAge }}岁</div>
                </Col>
              </Row>
              <Row v-if="detailData?.policies?.checkout?.time || detailData?.policies?.checkout?.instructions">
                <Col
                  flex="300px"
                  class="font-[700] text-[16px]"
                  >退房</Col
                >
                <Col
                  flex="auto"
                  class="text-[16px] w-0"
                >
                  <div v-if="detailData?.policies?.checkout?.time">{{ detailData?.policies?.checkout?.time || '-' }}之前退房</div>
                  <DynamicHtml
                    :html="detailData?.policies?.checkout?.instructions"
                    v-if="detailData?.policies?.checkout?.instructions"
                  ></DynamicHtml>
                </Col>
              </Row>
              <Row v-if="detailData?.policies?.specialInstructions">
                <Col
                  flex="300px"
                  class="font-[700] text-[16px]"
                  >特别入住说明</Col
                >
                <Col
                  flex="auto"
                  class="text-[16px] w-0"
                >
                  <DynamicHtml
                    :html="detailData?.policies?.specialInstructions"
                    v-if="detailData?.policies?.specialInstructions"
                  ></DynamicHtml>
                </Col>
              </Row>
              <Row v-if="detailData?.policies?.accessMethod">
                <Col
                  flex="300px"
                  class="font-[700] text-[16px]"
                  >进入方式</Col
                >
                <Col
                  flex="auto"
                  class="text-[16px] w-0"
                >
                  {{ detailData?.policies?.accessMethod }}
                </Col>
              </Row>
              <Row v-if="detailData?.policies?.pets">
                <Col
                  flex="300px"
                  class="font-[700] text-[16px]"
                  >宠物</Col
                >
                <Col
                  flex="auto"
                  class="text-[16px] w-0"
                >
                  <div
                    v-for="item in detailData.policies.pets"
                    :key="item"
                  >
                    {{ item }}
                  </div>
                </Col>
              </Row>
              <Row v-if="detailData?.policies?.childrenPolicy">
                <Col
                  flex="300px"
                  class="font-[700] text-[16px]"
                  >儿童及加床</Col
                >
                <Col
                  flex="auto"
                  class="text-[16px] w-0"
                >
                  {{ detailData.policies.childrenPolicy }}
                </Col>
              </Row>
              <Row>
                <Col
                  flex="300px"
                  class="font-[700] text-[16px]"
                  >该住宿接受的付款方式</Col
                >
                <Col
                  flex="auto"
                  class="text-[16px] w-0"
                >
                  {{ getWay(detailData?.onsitePayments?.options || []) }}
                </Col>
              </Row>
            </Space>
          </div>
          <Divider :margin="24" />
          <!-- 入住政策 -->
          <div class="flex items-center mb-[24px] relative overflow-hidden">
            <div class="text-[24px] font-[700]">重要信息</div>
          </div>
          <div class="px-[24px] text-[#373D45]">
            <Space
              direction="vertical"
              fill
              :size="0"
            >
              <template #split>
                <Divider :margin="24" />
              </template>
              <Row v-if="detailData?.fees?.mandatory">
                <Col
                  flex="300px"
                  class="font-[700] text-[16px]"
                  >费用</Col
                >
                <Col
                  flex="auto"
                  class="text-[16px] w-0"
                >
                  <DynamicHtml :html="detailData?.fees?.mandatory"></DynamicHtml>
                </Col>
              </Row>
              <Row v-if="detailData?.fees?.optional">
                <Col
                  flex="300px"
                  class="font-[700] text-[16px]"
                  >其他项目</Col
                >
                <Col
                  flex="auto"
                  class="text-[16px] w-0"
                >
                  <DynamicHtml :html="detailData?.fees?.optional"></DynamicHtml>
                </Col>
              </Row>
              <Row v-if="detailData?.fees?.knowBeforeYouGo">
                <Col
                  flex="300px"
                  class="font-[700] text-[16px]"
                  >您需知道</Col
                >
                <Col
                  flex="auto"
                  class="text-[16px] w-0"
                >
                  <DynamicHtml :html="detailData?.fees?.knowBeforeYouGo"></DynamicHtml>
                </Col>
              </Row>
              <Row v-if="detailData?.fees?.generals && detailData?.fees?.generals.length > 0">
                <Col
                  flex="300px"
                  class="font-[700] text-[16px]"
                  >其他注意事项</Col
                >
                <Col
                  flex="auto"
                  class="text-[16px] w-0"
                >
                  <div
                    v-for="item in detailData?.fees?.generals"
                    :key="item"
                  >
                    {{ item }}
                  </div>
                </Col>
              </Row>
            </Space>
          </div>
          <Divider :margin="24" />
          <!-- 基础设施 -->
          <div class="flex items-center mb-[24px] relative overflow-hidden">
            <div
              id="facilityId"
              class="absolute -top-[250px]"
            ></div>
            <div class="text-[24px] font-[700]">服务设施</div>
          </div>
          <div class="px-[24px] text-[#373D45]">
            <Space
              direction="vertical"
              fill
              :size="0"
            >
              <template #split>
                <Divider :margin="24" />
              </template>
              <Row
                v-for="item in detailData?.amenities"
                :key="item.amenityCategoriesEnum"
              >
                <Col
                  flex="300px"
                  class="font-[700] text-[16px]"
                  >{{ item.amenityCategoriesName }}</Col
                >
                <Col
                  flex="auto"
                  class="text-[16px] w-0"
                >
                  <div
                    v-for="nameItem in item.nameList"
                    :key="nameItem"
                    class="flex items-center gap-[6px]"
                  >
                    <div class="w-[4px] h-[4px] rounded-full bg-[#333]"></div>
                    {{ nameItem }}
                  </div>
                </Col>
              </Row>
            </Space>
          </div>
          <Divider :margin="24" />
        </div>
      </div>
      <!-- 滚动到一定定位到顶部元素 -->
      <div
        class="fixed top-[72px] left-0 right-0 bg-[#fff] !z-10 shadow-[0px_6px_32px_0px_rgba(0,0,0,0.05)]"
        v-if="useStore.scrollTopNum >= 720"
      >
        <div class="w-[1440px] mx-auto pt-[24px] pb-[8px]">
          <div class="flex items-center gap-[30px] mb-[24px]">
            <RangePicker
              v-model="dataTime"
              position="bottom"
              :disabled-date="(current: string | number | Date | dayjs.Dayjs | null | undefined) => dayjs(current).isBefore(dayjs().subtract(1, 'day')) || dayjs(current).isAfter(dayjs().add(1, 'year'))"
              @change="(value) => handleTimeChange(value as string[])"
            >
              <div class="flex items-center gap-[12px] px-[24px] py-[8px] h-[56px] border border-[#B4B8BD] rounded-[12px] w-[520px] cursor-pointer">
                <img
                  src="https://hx-mp-res.hitrips.cn/ayh-web/date.png"
                  alt=""
                  class="w-[24px] shrink-0"
                />
                <div class="flex-auto flex flex-col justify-between">
                  <div class="text-[#373D45] text-[12px]">日期</div>
                  <div class="h=[22px] leading-[22px] text-[#07080A]">{{ searchInfo?.startTimeStr }}-{{ searchInfo?.endTimeStr }}</div>
                </div>
              </div>
            </RangePicker>
            <div
              v-if="isDeactivated"
              class="h-[56px] rounded-[12px] w-[520px] overflow-hidden px-[24px] py-[8px] flex items-center border border-[#B4B8BD] gap-[12px]"
            >
              <img
                src="https://hx-mp-res.hitrips.cn/ayh-web/people.png"
                alt=""
                class="w-[24px] shrink-0"
              />
              <div class="flex-auto flex flex-col justify-between">
                <div class="text-[#373D45] text-[12px]">旅客</div>
                <PeopleChoose
                  :customerRoomList="searchInfo.customerRoomList"
                  @save="handlePeopleSave"
                ></PeopleChoose>
              </div>
            </div>
          </div>
          <div class="">
            <CategoryCheck
              :category="category"
              v-model="radioValue"
              @onTapChange="onTapChange"
            ></CategoryCheck>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Space, Button, Rate, Message, Image, RangePicker, Row, Col, Divider, Spin } from '@arco-design/web-vue'
import { ref, onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useSearch } from '@/store'
import dayjs from 'dayjs'
import { WEEK_TEXT_MAP } from '@/composable/constant'
import RoomDetailModal from './components/room-detail-modal.vue'
import RpDetailModal from './components/rp-detail-modal.vue'
import CategoryPhotoWallModal from './components/category-photo-wall-modal.vue'
import CategoryCheck from './components/category-check.vue'
import { useUserStore, useOrder, startTime, endTime, startTimeStr, endTimeStr } from '@/store'
import { useHotel } from '@/composable/hotel/hotel'
import { HotelDetailRes, HotelRoomRatePriceVO, CustomerRoomList, HotelRoomBedGroupsVO, SearchInfo, RuleName, RuleCode } from '@/composable/hotel/hotel.d'
import PeopleChoose from '@/components/search/people-choose.vue'
import DynamicHtml from '@/components/dynamic-html.vue'

defineOptions({
  name: 'HotelDetail',
})

const isDeactivated = ref(true)
const { getHotelDetail, getHotelRate } = useHotel()

const useStore = useUserStore()
const orderStore = useOrder()
const router = useRouter()
const route = useRoute()
const searchStore = useSearch()
const detailData = ref<HotelDetailRes>()
const showMoreRoom = ref(false)

const hotelImages = computed(() => {
  const imagesList = detailData.value?.hotelInfo?.imageList?.filter((item) => item.caption !== '主图片') || []
  return imagesList
})

const getWay = (options: { id: string; name: string }[]) => {
  return options.map((item: { name: string }) => item.name).join('、') || '-'
}

const category = ref([
  {
    id: 'roomId',
    name: '房间',
  },
  {
    id: 'introduceId',
    name: '介绍',
  },
  {
    id: 'policyId',
    name: '政策',
  },
  {
    id: 'facilityId',
    name: '设施',
  },
])
const isStopWatchScroll = ref(false)

const dataTime = ref<string[]>([])
const radioValue = ref<string>(category.value[0]?.id)

const handleTimeChange = (val: string[]) => {
  if (val[0] == val[1]) return Message.error('开始和结束时间不能为同一天')
  searchInfo.value = {
    ...searchInfo.value,
    startTime: val[0],
    endTime: val[1],
    startTimeStr: dayjs(val[0]).format('MM月DD日') + `(${WEEK_TEXT_MAP[dayjs(val[0]).day()]})`,
    endTimeStr: dayjs(val[1]).format('MM月DD日') + `(${WEEK_TEXT_MAP[dayjs(val[1]).day()]})`,
  }
  init()
}
const handlePeopleSave = (value: CustomerRoomList[]) => {
  searchInfo.value = {
    ...searchInfo.value,
    customerRoomList: value,
  }
  init()
}

const getYouHu = (amenities?: string[], promotions?: string[]) => {
  if (amenities) {
    if (promotions) {
      return amenities.concat(promotions).join('、')
    } else {
      return amenities.join('、')
    }
  }
  return ''
}

const rpLoading = ref(false)
const getQuote = () => {
  // 获取报价

  getHotelRate({
    propertyIds: [route.query.id as string],
    saleScenarioPackage: searchInfo.value.saleScenarioPackage as number,
    startDate: searchInfo.value.startTime,
    endDate: searchInfo.value.endTime,
    customerRoomList: searchInfo.value.customerRoomList as CustomerRoomList[],
    ratePlanCount: searchStore.ratePlanCount,
  })
    .then((res) => {
      const { roomList = [] } = res.data?.[0] || []
      if (roomList.length > 0) {
        const showRoom: HotelDetailRes[] = []
        const hideRoom: HotelDetailRes[] = []
        detailData.value?.roomList?.forEach((room: HotelDetailRes) => {
          const bookingRate: HotelRoomRatePriceVO[] = []
          const noBookingRate: HotelRoomRatePriceVO[] = []
          const findRateLists = roomList.find((item) => room.roomId === item.roomId)?.roomRateList || []
          findRateLists.forEach((filterItem) => {
            if (filterItem.status === 0) {
              // 可预订
              bookingRate.push(filterItem)
            } else {
              // 不可预订
              noBookingRate.push(filterItem)
            }
          })
          room.ratePlanList = [...bookingRate, ...noBookingRate]
          room.showRateLength = bookingRate.length
          room.hasShowNoBooking = false
          room.hasHideRate = noBookingRate.length > 0 ? true : false

          if (bookingRate.length === 0) {
            // 没有可预订RP
            hideRoom.push(room)
          } else {
            showRoom.push(room)
          }
        })

        detailData.value!.roomList = [...showRoom, ...hideRoom]
        detailData.value!.showRoomLength = showRoom.length
        detailData.value!.hasHideRoom = hideRoom.length > 0 ? true : false
      } else {
        // 没有rp
        detailData.value!.showRoomLength = 0
        detailData.value!.hasHideRoom = true
      }
    })
    .finally(() => {
      rpLoading.value = false
    })
}

const onTapChange = () => {
  isStopWatchScroll.value = true
  setTimeout(() => {
    isStopWatchScroll.value = false
  }, 1000)
}

const getBed = (bed: HotelRoomBedGroupsVO[]) => {
  return bed?.map((item) => item.description).join('或')
}

watch(
  () => useStore.scrollTopNum,
  () => {
    if (!isStopWatchScroll.value) {
      const roomIdExample = document.getElementById('roomId')
      const roomIdTop = roomIdExample?.getBoundingClientRect()?.top || 0
      const introduceIdExample = document.getElementById('introduceId')
      const introduceIdTop = introduceIdExample?.getBoundingClientRect()?.top || 0
      const policyIdExample = document.getElementById('policyId')
      const policyIdTop = policyIdExample?.getBoundingClientRect()?.top || 0
      const facilityIdExample = document.getElementById('facilityId')
      const facilityIdTop = facilityIdExample?.getBoundingClientRect()?.top || 0
      if (roomIdTop < 100 && roomIdTop > -100) {
        radioValue.value = 'roomId'
      }
      if (introduceIdTop < 50 && introduceIdTop > -50) {
        radioValue.value = 'introduceId'
      }
      if (policyIdTop < 50 && policyIdTop > -50) {
        radioValue.value = 'policyId'
      }
      if (facilityIdTop < 50 && facilityIdTop > -50) {
        radioValue.value = 'facilityId'
      }
    }
  },
  {
    deep: true,
  }
)

const init = () => {
  const locationStartTime = searchInfo.value?.startTime

  // 表单的日期在今天之前
  if (locationStartTime && dayjs(locationStartTime).isBefore(dayjs().format('YYYY-MM-DD'))) {
    Message.info('以为您切换至最新日期')
    dataTime.value = [startTime, endTime]
    handleTimeChange(dataTime.value)
  } else {
    onTapChange()
    rpLoading.value = true
    showMoreRoom.value = false
    getHotelDetail({
      propertyId: route.query.id as string,
      startDate: searchInfo.value.startTime as string,
      endDate: searchInfo.value.endTime as string,
      customerRoomList: searchInfo.value.customerRoomList as CustomerRoomList[],
    })
      .then((res) => {
        const { data } = res
        data.roomList?.forEach((room) => {
          room.ratePlanList = []
          return room
        })
        detailData.value = data

        if (data.roomList && data.roomList.length > 0) {
          getQuote()
        }
      })
      .catch(() => {
        rpLoading.value = false
      })
  }
}

const searchInfo = ref<Partial<SearchInfo>>({})
const day = computed(() => {
  return searchInfo.value.endTime ? dayjs(searchInfo.value.endTime).diff(searchInfo.value.startTime, 'day') : 0
})
onMounted(() => {
  if (route.query.searchInfo) {
    searchInfo.value = JSON.parse(route.query.searchInfo as string)

    const locationStartTime = searchInfo.value?.startTime
    // 路由的日期在今天之前
    if (locationStartTime && dayjs(locationStartTime).isBefore(dayjs().format('YYYY-MM-DD'))) {
      dataTime.value = [startTime, endTime]
      searchInfo.value = {
        ...searchInfo.value,
        startTime,
        endTime,
        startTimeStr,
        endTimeStr,
      }
    } else {
      dataTime.value = [searchInfo.value.startTime || '', searchInfo.value.endTime || '']
    }
  } else {
    dataTime.value = [startTime, endTime]
    searchInfo.value = {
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
    }
  }

  init()
})

const handleReserve = (rp: HotelRoomRatePriceVO, roomId: string, roomName: string) => {
  const locationStartTime = searchInfo.value?.startTime

  // 表单的日期在今天之前
  if (locationStartTime && dayjs(locationStartTime).isBefore(dayjs().format('YYYY-MM-DD'))) {
    Message.info('以为您切换至最新日期')
    dataTime.value = [startTime, endTime]
    handleTimeChange(dataTime.value)
  } else {
    orderStore.rpInfo = rp
    orderStore.updateOrderInfo({
      propertyId: route.query.id as string,
      roomId,
      roomName,
    })

    router.push({
      path: '/hotel/hotel-order',
      query: {
        startTime: dayjs(searchInfo.value.startTime).format('YYYY-MM-DD'),
        endTime: dayjs(searchInfo.value.endTime).format('YYYY-MM-DD'),
        customerRoomList: JSON.stringify(searchInfo.value.customerRoomList),
      },
    })
  }
}

watch(
  () => router.currentRoute.value,
  () => {
    radioValue.value = category.value[0]?.id
  },
  {
    immediate: true,
  }
)
onActivated(() => {
  isDeactivated.value = true
})
onDeactivated(() => {
  isDeactivated.value = false
})
</script>

<style scoped lang="less">
.score-bg {
  background: linear-gradient(270deg, #4c81eb 0%, rgba(76, 129, 235, 0.37) 100%);
}

.searchTime {
  height: 86px;
  border: 3px solid transparent;
  border-radius: 20px;
  background-image: linear-gradient(#fff, #fff), linear-gradient(135deg, rgba(255, 246.0000005364418, 122.00000032782555, 1), rgba(110.57522177696228, 255, 255, 1));
  background-origin: border-box;
  background-clip: content-box, border-box;
  &:hover {
    box-shadow: 0px 8px 32px 0px rgba(25, 55, 17, 0.1);
  }
}
.rp-shadow {
  &:hover {
    box-shadow: 0px 8px 32px 0px rgba(0, 0, 0, 0.1);
  }
}
.arco-divider-horizontal {
  border-bottom: 1px solid #f3f4f8;
}

.img-wrap {
  .hotel-img {
    transition: all 0.3s;
  }
  &:hover .hotel-img {
    transform: scale(1.2);
  }
}
.room-title {
  &:hover {
    color: #ff590f;
    .room-icon {
      color: #ff590f;
    }
  }
}
:deep(.arco-skeleton-line-row) {
  border-radius: 20px;
}
</style>
