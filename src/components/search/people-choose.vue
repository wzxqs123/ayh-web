<template>
  <Trigger
    :popup-visible="searchStore.peopleVisible"
    position="bottom"
    :popup-translate="[-16, 16]"
    :arrow-style="{
      width: '14px',
      height: '14px',
      boxShadow: '0 2px 8px 0 rgba(0, 0, 0, 0.15)',
    }"
    update-at-scroll
    :click-to-close="false"
    :unmount-on-close="true"
  >
    <div
      @click.prevent.stop="handleOpen"
      class="cursor-pointer"
    >
      {{ props.customerRoomList?.length }}间客房，{{ searchAllPeople }}位旅客
    </div>
    <template #content>
      <Form
        :model="form"
        auto-label-width
        ref="formRef"
      >
        <div class="bg-[#fff] w-[370px] max-h-[60vh] rounded-[16px] pl-[16px] pr-[24px] py-[24px] overflow-y-auto custom-trigger relative">
          <Space
            direction="vertical"
            fill
          >
            <template #split>
              <Divider />
            </template>
            <div
              v-for="(item, index) in dataList"
              :key="index"
            >
              <div>
                <div class="title mb-[12px]">客房{{ index + 1 }}</div>
                <div class="flex items-center justify-between mb-[12px]">
                  <div>成人数</div>
                  <Space>
                    <img
                      :src="item.numberOfAdults > 1 ? 'https://hx-mp-res.hitrips.cn/ayh-web/decrease.png' : 'https://hx-mp-res.hitrips.cn/ayh-web/decrase-disable.png'"
                      alt=""
                      class="w-[24px]"
                      @click="
                        () => {
                          if (item.numberOfAdults > 1) {
                            item.numberOfAdults--
                          }
                        }
                      "
                    />

                    <div class="w-[18px] text-center">{{ item.numberOfAdults }}</div>
                    <img
                      :src="item.numberOfAdults < 16 && peopleTotal < 20 ? 'https://hx-mp-res.hitrips.cn/ayh-web/add.png' : 'https://hx-mp-res.hitrips.cn/ayh-web/add-disable.png'"
                      alt=""
                      class="w-[24px]"
                      @click="
                        () => {
                          if (item.numberOfAdults < 16 && peopleTotal < 20) {
                            item.numberOfAdults++
                          }
                        }
                      "
                    />
                  </Space>
                </div>
                <div class="flex items-center justify-between mb-[12px]">
                  <div>儿童数(0-17)</div>
                  <Space>
                    <img
                      :src="item.numberOfChildren > 0 ? 'https://hx-mp-res.hitrips.cn/ayh-web/decrease.png' : 'https://hx-mp-res.hitrips.cn/ayh-web/decrase-disable.png'"
                      alt=""
                      class="w-[24px]"
                      @click="
                        () => {
                          if (item.numberOfChildren > 0) {
                            item.numberOfChildren--
                            form[`key-${index}`].pop()
                          }
                        }
                      "
                    />

                    <div class="w-[18px] text-center">{{ item.numberOfChildren }}</div>
                    <img
                      :src="item.numberOfChildren < 3 && childrenTotal < 6 && peopleTotal < 20 ? 'https://hx-mp-res.hitrips.cn/ayh-web/add.png' : 'https://hx-mp-res.hitrips.cn/ayh-web/add-disable.png'"
                      alt=""
                      class="w-[24px]"
                      @click="
                        () => {
                          if (item.numberOfChildren < 3 && childrenTotal < 6 && peopleTotal < 20) {
                            item.numberOfChildren++
                            if (!form[`key-${index}`]) {
                              form[`key-${index}`] = []
                            }
                            form[`key-${index}`].push({ age: '' })
                          }
                        }
                      "
                    />
                  </Space>
                </div>
                <div v-if="form[`key-${index}`]?.length > 0">
                  <div class="text-[#757B82] mb-[12px]">请选择每位儿童年龄，以便为您查询合适的客房和床型，可能还有特价优惠</div>

                  <FormItem
                    v-for="(childrenItem, childrenIndex) in form[`key-${index}`]"
                    :key="childrenIndex"
                    :field="`key-${index}[${childrenIndex}].age`"
                    :label="`儿童${childrenIndex + 1}`"
                    :rules="[{ required: true, message: '年龄必选' }]"
                  >
                    <Select
                      v-model="childrenItem.age"
                      placeholder="请选择年龄"
                      :options="kidOptions"
                    ></Select>
                  </FormItem>
                </div>
                <div
                  class="text-right"
                  v-if="dataList.length > 1"
                >
                  <Button
                    type="text"
                    @click="() => handleDelete(index)"
                  >
                    删除客房
                  </Button>
                </div>
              </div>
            </div>
          </Space>
          <div class="text-right mb-[20px]">
            <Button
              type="text"
              @click="handleAdd"
              :disabled="dataList.length >= 8 || peopleTotal >= 20"
            >
              添加另一间客房
            </Button>
          </div>
          <Button
            long
            type="primary"
            size="large"
            @click="handleSave"
          >
            确认
          </Button>
        </div>
      </Form>
    </template>
  </Trigger>
</template>

<script setup lang="ts">
import { Trigger, Space, Divider, Form, FormItem, Select, Button } from '@arco-design/web-vue'
import { ref } from 'vue'
import { useSearch, useUserStore } from '@/store'
import { CustomerRoomList } from '@/composable/hotel/hotel.d'

const props = defineProps<{
  customerRoomList?: CustomerRoomList[]
}>()

const emit = defineEmits<{
  (e: 'save', value: CustomerRoomList[]): void
}>()

const searchStore = useSearch()
const useStore = useUserStore()

watch(
  () => useStore.scrollTopNum,
  () => {
    searchStore.setPeopleVisible(false)
  }
)

const kidOptions = [
  {
    label: `1岁以下`,
    value: 0,
  },
].concat(
  Array.from({ length: 17 }).map((item, index) => {
    const age = index + 1
    return {
      label: `${age}岁`,
      value: age,
    }
  })
)

const formRef = ref()
const form = ref<Record<string, any>>({})
const dataList = ref<Record<string, any>[]>([
  {
    numberOfAdults: 1,
    numberOfChildren: 0,
    children: [],
  },
])
watch(
  () => searchStore.peopleVisible,
  (val) => {
    if (!val) {
      form.value = {}
      dataList.value = [
        {
          numberOfAdults: 1,
          numberOfChildren: 0,
          children: [],
        },
      ]
    }
  }
)

// 儿童总数
const childrenTotal = computed(() => {
  return dataList.value.reduce((total, room) => total + room.numberOfChildren, 0)
})

// 成人+儿童总数
const peopleTotal = computed(() => {
  return dataList.value.reduce((total, room) => total + room.numberOfChildren + room.numberOfAdults, 0)
})

const searchAllPeople = computed(() => {
  return props.customerRoomList
    ? props.customerRoomList.reduce((num, item) => {
        return num + item.adultNum + item.kidAgeList.length
      }, 0)
    : 0
})

const handleOpen = () => {
  searchStore.closeHotelTrigger()
  searchStore.setPeopleVisible(true)

  dataList.value = props.customerRoomList!.map((item, index) => {
    if (item.kidAgeList.length > 0) {
      form.value[`key-${index}`] = item.kidAgeList.map((kidAge) => {
        return {
          age: kidAge,
        }
      })
    }
    return {
      numberOfAdults: item.adultNum,
      numberOfChildren: item.kidAgeList.length,
      children: [],
    }
  })
}

const handleSave = () => {
  formRef.value.validate().then((res: any) => {
    if (!res) {
      const rawForm = toRaw(form.value)
      const formKeyItems = Object.keys(rawForm)
      formKeyItems.forEach((key) => {
        const index = Number(key.split('-')[1])
        dataList.value[index].children = rawForm[key]
      })

      const newData = dataList.value.map((item) => {
        return {
          adultNum: item.numberOfAdults,
          kidAgeList: item.children.map((child: { age: number }) => child.age),
        }
      })

      emit('save', newData)
      searchStore.setPeopleVisible(false)
    }
  })
}
const handleDelete = (index: number) => {
  dataList.value.splice(index, 1)
  if (form.value[`key-${index}`]) {
    delete form.value[`key-${index}`]
  }
  Object.entries(form.value).forEach(([key, value]) => {
    const keyIndex = Number(key.split('-')[1])
    if (keyIndex > index) {
      delete form.value[`key-${keyIndex}`]
      form.value[`key-${keyIndex - 1}`] = value
    }
  })
}
const handleAdd = () => {
  dataList.value.push({
    numberOfAdults: 1,
    numberOfChildren: 0,
    children: [],
  })
}
</script>

<style scoped lang="less">
.custom-trigger {
  box-shadow: 0 2px 8px 0 rgba(0, 0, 0, 0.15);
  .title {
    font-size: 16px;
    color: #373d45;
    font-weight: bold;
  }
}

.custom-input {
  :deep(.arco-input-size-medium) {
    padding: 0;
    font-size: 16px;
    color: #07080a;
    height: 22px;
    line-height: 22px;
  }
}
.city-item:not(:last-child)::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  display: block;
  width: 100%;
  height: 1px;
  background-color: #f3f4f8;
}
</style>
