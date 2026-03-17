<template>
  <div class="border-[1px] border-[#E2E3E5] rounded-[12px] mt-[24px] text-[16px]">
    <div class="h-[60px] flex items-center px-[24px] box-border border-b-[1px] border-b-[E2E3E5] text-[20px]">重要信息</div>
    <div class="px-[24px] pt-[16px] pb-[20px]">
      <div
        class="mb-[20px]"
        v-if="props.fees?.mandatory"
      >
        <div class="font-[700] text-[16px] mb-[10px]">费用</div>
        <DynamicHtml :html="props.fees?.mandatory"></DynamicHtml>
      </div>
      <div
        class="mb-[20px]"
        v-if="props.fees?.optional"
      >
        <div class="font-[700] text-[16px] mb-[10px]">其他项目</div>
        <DynamicHtml :html="props.fees?.optional"></DynamicHtml>
      </div>
      <div
        class="mb-[20px]"
        v-if="props.fees?.knowBeforeYouGo"
      >
        <div class="font-[700] text-[16px] mb-[10px]">您需知道</div>
        <DynamicHtml :html="props.fees?.knowBeforeYouGo"></DynamicHtml>
      </div>
      <div
        class="mb-[20px]"
        v-if="props.fees?.generals && props.fees?.generals.length > 0"
      >
        <div class="font-[700] text-[16px] mb-[10px]">其他注意事项</div>
        <div
          v-for="item in props.fees?.generals"
          :key="item"
        >
          {{ item }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { HotelFeesVO } from '@/composable/hotel/hotel.d'
import DynamicHtml from '@/components/dynamic-html.vue'

const props = defineProps<{
  fees: HotelFeesVO
}>()
</script>
