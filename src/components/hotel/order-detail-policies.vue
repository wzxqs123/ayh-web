<template>
  <div class="border-[1px] border-[#E2E3E5] rounded-[12px] mt-[24px] text-[16px]">
    <div class="h-[60px] flex items-center px-[24px] box-border border-b-[1px] border-b-[E2E3E5] text-[20px]">酒店政策</div>
    <div class="px-[24px] pt-[16px] pb-[20px]">
      <div
        class="mb-[20px] text-[16px]"
        v-if="props.policies?.checkin?.beginTime || props.policies?.checkin?.instruction || props.policies?.checkin?.minAge"
      >
        <div class="font-[700] text-[16px] mb-[10px]">入住</div>
        <div v-if="props.policies?.checkin?.beginTime">开始办理入住：{{ props.policies?.checkin?.beginTime || '-' }}；停止办理入住：{{ props.policies?.checkin?.endTime || '-' }}</div>
        <DynamicHtml
          :html="props.policies?.checkin?.instructions"
          v-if="props.policies?.checkin?.instructions"
        ></DynamicHtml>
        <div v-if="typeof props.policies?.checkin?.minAge === 'number'">住客需年满{{ props.policies?.checkin?.minAge }}岁</div>
      </div>
      <div
        class="mb-[20px] text-[16px]"
        v-if="props.policies?.checkout?.time || props.policies?.checkout?.instructions"
      >
        <div class="font-[700] text-[16px] mb-[10px]">退房</div>
        <div v-if="props.policies?.checkout?.time">{{ props.policies?.checkout?.time || '-' }}之前退房</div>
        <DynamicHtml
          :html="props.policies?.checkout?.instructions"
          v-if="props.policies?.checkout?.instructions"
        ></DynamicHtml>
      </div>
      <div
        class="mb-[20px] text-[16px]"
        v-if="props.policies?.specialInstructions"
      >
        <div class="font-[700] text-[16px] mb-[10px]">特别入住说明</div>
        <div>{{ props.policies?.specialInstructions }}</div>
      </div>
      <div
        class="mb-[20px] text-[16px]"
        v-if="props.policies?.accessMethod"
      >
        <div class="font-[700] text-[16px] mb-[10px]">进入方式</div>
        <div>
          {{ props.policies?.accessMethod }}
        </div>
      </div>
      <div
        class="mb-[20px] text-[16px]"
        v-if="props.policies?.pets"
      >
        <div class="font-[700] text-[16px] mb-[10px]">宠物</div>
        <div
          v-for="item in props.policies?.pets"
          :key="item"
        >
          {{ item }}
        </div>
      </div>
      <div
        class="mb-[20px] text-[16px]"
        v-if="props.policies?.childrenPolicy"
      >
        <div class="font-[700] text-[16px] mb-[10px]">儿童及加床</div>
        <div>
          {{ props.policies?.childrenPolicy }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { HotelPoliciesVO } from '@/composable/hotel/hotel.d'
import DynamicHtml from '@/components/dynamic-html.vue'

const props = defineProps<{
  policies: HotelPoliciesVO
}>()
</script>
