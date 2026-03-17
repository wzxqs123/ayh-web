<template>
  <div class="border-[1px] border-[#E2E3E5] px-[24px] pb-[24px] pt-[8px] rounded-[12px]">
    <SearchForm
      :rules="rules"
      :value="searchForm"
      @search="onSearch"
    ></SearchForm>

    <Tabs
      @change="(val)=>tabChange(val as string)"
      default-active-key="all"
    >
      <TabPane
        v-for="item in tabItems"
        :key="item.key"
        :title="item.title"
      ></TabPane>
    </Tabs>
    <div class="">
      <div
        class="mb-[24px] border-[1px] border-[#E2E3E5] rounded-[12px] hover:shadow-lg"
        v-for="orderItem in data"
        :key="orderItem.orderId"
      >
        <div class="px-[24px] h-[60px] flex items-center justify-between box-border border-b-[1px] border-[#E2E3E5]">
          <Space class="flex-auto">
            <template #split>
              <Divider
                direction="vertical"
                :margin="4"
              />
            </template>
            <div>订单号：{{ orderItem.orderId }} </div>
            <div v-if="orderItem.itineraryId">行程编码：{{ orderItem.itineraryId }} </div>
            <div>预订日期：{{ orderItem.createTime }} </div>
          </Space>
          <div class="shrink-0">
            <div
              :style="getStyle(orderItem.status)"
              class="h-[30px] w-[58px] leading-[30px] text-center rounded-[3px]"
            >
              {{ getOrderStatusName(orderItem.status) }}
            </div>
          </div>
        </div>
        <div
          class="py-[20px] px-[24px] flex items-stretch gap-[12px] cursor-pointer"
          @click="goDetail(orderItem.orderId)"
        >
          <div class="w-[120px] h-[120px] shrink-0 rounded-[12px] overflow-hidden">
            <Image
              :src="orderItem.hotel?.imageUrl?.['70px']?.href"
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

          <div class="flex flex-col justify-between flex-auto">
            <div>
              <div class="text-[#2F2F2F] text-[16px] font-bold mb-[8px]">{{ orderItem.hotel?.name }}</div>
              <div
                class="text-[#757B82] mb-[8px]"
                v-if="orderItem.hotel?.address"
              >
                {{ orderItem.hotel?.address }}
              </div>
              <Space>
                <template #split>
                  <Divider
                    direction="vertical"
                    :margin="4"
                  />
                </template>
                <div><span class="text-[#757B82]">入离时间：</span>{{ orderItem.checkIn }} 至 {{ orderItem.checkOut }}</div>
                <div>{{ orderItem.guestName }}</div>
                <div>{{ orderItem.roomType }}</div>
              </Space>
            </div>
            <div class="text-[#FF4222] flex items-baseline font-bold">
              <div class="text-[12px]">CNY</div>
              <div class="text-[20px]">{{ orderItem.price?.value }}</div>
            </div>
          </div>
        </div>
      </div>
      <div
        v-if="loading"
        class="flex items-center justify-center py-[50px]"
      >
        <Spin dot></Spin>
      </div>
      <div
        v-if="!loading && total === 0"
        class="flex flex-col items-center justify-center py-[60px]"
      >
        <img
          src="https://hx-mp-res.hitrips.cn/ayh-web/empty-order.png"
          alt=""
          class="w-[204px]"
        />
        <div class="text-[20px] text-[#767675] mt-[18px]">很抱歉，您暂无订单</div>
      </div>
      <div class="flex justify-end">
        <Pagination
          :total="total"
          :page="page"
          @pageChange="pageChange"
        ></Pagination>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Tabs, TabPane, Spin, Space, Divider, Image } from '@arco-design/web-vue'
import { SearchForm, SearchRule } from '@/components/search-form'
import { OrderListQuery, Status } from '@/composable/hotel/hotel.d'
import { usePageQuery } from '@/fetch/use-page-query'
import { SERVICE_TOOLS_GATEWAY } from '@/composable/constant'
import Pagination from '@/components/pagination/index.vue'
import { PageType } from '@/components/pagination/type'

const router = useRouter()

const rules: Ref<SearchRule[]> = computed(() => [
  {
    label: '订单编号',
    placeholder: '请输入',
    field: 'orderId',
    type: 'Input',
    props: {
      allowClear: true,
    },
  },
  {
    label: '房间确认号',
    placeholder: '请输入',
    field: 'confirmationId',
    type: 'Input',
    props: {
      allowClear: true,
    },
  },
  {
    label: '行程编码',
    placeholder: '请输入',
    field: 'itineraryId',
    type: 'Input',
    props: {
      allowClear: true,
    },
  },
  {
    label: '手机号',
    placeholder: '请输入',
    field: 'number',
    type: 'Input',
    props: {
      allowClear: true,
    },
  },
  {
    label: '电子邮箱',
    placeholder: '请输入',
    field: 'email',
    type: 'Input',
    props: {
      allowClear: true,
    },
  },
])
const tabItems = [
  {
    title: '全部',
    key: 'all',
  },
  {
    title: '待确认',
    key: Status.Confirming,
  },
  {
    title: '待出行',
    key: Status.Checking,
  },
  {
    title: '已完成',
    key: Status.Completed,
  },
  {
    title: '已取消',
    key: Status.Canceled,
  },
]

const searchForm = ref<OrderListQuery>({
  orderId: '',
  itineraryId: '',
})

const { data, page, total, query, loading } = usePageQuery(`/app/${SERVICE_TOOLS_GATEWAY}/query/order/page`, searchForm, { immediate: false })

const tabChange = (key: string | Status) => {
  if (key === 'all') {
    searchForm.value.status = undefined
  } else {
    searchForm.value.status = key as Status
  }
  page.value.pageNum = 1
  query()
}

const onSearch = (value?: any) => {
  page.value.pageNum = 1
  searchForm.value = { ...searchForm.value, ...value }
  query()
}

const getStyle = (val: Status) => {
  switch (val) {
    case Status.Checking:
      return {
        background: 'rgba(19,171,97,0.14)',
        color: '#13AB61',
      }
    case Status.Completed:
      return {
        background: 'rgba(56,114,228,0.14)',
        color: '#3872E4',
      }
    case Status.Confirming:
      return {
        background: 'rgba(255,93,21,0.14)',
        color: '#FF5D15',
      }
    case Status.Paying:
      return {
        background: 'rgba(255,93,21,0.14)',
        color: '#FF5D15',
      }
    default:
      return {
        background: 'rgba(87, 93, 130, 0.14)',
        color: '#757B82',
      }
  }
}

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

const pageChange = (pageObj: PageType) => {
  page.value.pageNum = pageObj.pageNum
  page.value.pageSize = pageObj.pageSize
  query()
}

const goDetail = (orderId: string) => {
  router.push({
    path: '/hotel/order-detail',
    query: {
      orderId,
    },
  })
}

onMounted(() => {
  query()
})
</script>
