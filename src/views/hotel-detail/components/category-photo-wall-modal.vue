<template>
  <div @click.stop.prevent="handleClick">
    <slot></slot>
  </div>

  <Modal
    v-model:visible="visible"
    @ok="handleOk"
    @cancel="handleCancel"
    title="酒店图片"
    title-align="start"
    :footer="false"
    :width="1200"
    modal-class="select-none h-[80vh]"
    :body-style="{ height: 'calc(100% - 48px)' }"
  >
    <div class="h-full flex flex-col gap-[20px]">
      <Scrollbar
        ref="scrollRef"
        class="max-h-[172px] shrink-0"
        style="overflow-y: auto"
      >
        <Space
          wrap
          :size="20"
        >
          <div
            class="hover:bg-[#2F2F2F] hover:text-[#fff] cursor-pointer h-[32px] leading-[32px] px-[20px] rounded-full text-[16px] box-border"
            v-for="item in imageCategory"
            :key="item"
            @click="handleTagClick(item)"
            :class="[item === currentTag ? 'text-[#fff] bg-[#2F2F2F]' : 'bg-[#EAEAEA] text-[#999A9F]']"
          >
            {{ item }}({{ getLength(item) }})
          </div>
        </Space>
      </Scrollbar>
      <div class="flex-auto h-0">
        <Scrollbar
          ref="scrollRef"
          outer-class="h-full"
          class="h-full"
          style="overflow-y: auto"
        >
          <div class="flex flex-wrap gap-3">
            <Image
              v-for="(item, index) in imageLists"
              :key="item.links?.['350px'].href"
              :src="item.links?.['350px'].href || 'https://hx-mp-res.hitrips.cn/ayh-web/img-empty.png'"
              fit="cover"
              width="276px"
              height="210px"
              class="cursor-pointer overflow-hidden"
              :class="index === currentImage ? 'border-solid border-[2px] border-[#fff]' : 'brightness-[0.6] hover:brightness-[0.9]'"
              :preview="false"
              @click="imageClick(index)"
            >
              <template #loader>
                <!-- <img
                  width="276"
                  height="210"
                  src="https://hx-mp-res.hitrips.cn/ayh-web/img-empty.png"
                  style="filter: blur(5px)"
                /> -->
                <div class="loader-animate"></div>
              </template>
            </Image>
          </div>
        </Scrollbar>
      </div>
    </div>
  </Modal>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Modal, Image, Scrollbar, Space } from '@arco-design/web-vue'
import { ImageVO } from '@/composable/hotel/hotel.d'

const props = defineProps<{
  hotelImages: ImageVO[]
}>()

const scrollRef = ref()
const visible = ref(false)

const formatImage = computed(() => {
  const imageMap: Record<string, ImageVO[]> = {}
  props.hotelImages?.forEach((item) => {
    if (imageMap[item.caption!]) {
      imageMap[item.caption!].push(item)
    } else {
      imageMap[item.caption!] = [item]
    }
  })
  return imageMap
})
const imageCategory = computed<string[]>(() => {
  return Object.keys(formatImage.value)
})

const imageLists = computed(() => {
  return formatImage.value[currentTag.value] || []
})

const currentImage = ref(0)
const currentTag = ref(imageCategory.value[0])

const getLength = (key: string) => {
  return formatImage.value[key].length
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

const imageClick = (index: number) => {
  currentImage.value = index
}
const handleTagClick = (categoryName: string) => {
  currentTag.value = categoryName

  // tag切换显示第一个
  currentImage.value = 0
  scrollRef.value.scrollTop(0)
}
</script>
