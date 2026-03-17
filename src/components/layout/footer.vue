<template>
  <div class="bg-[#F5F5F5] text-[16px] text-[#757B82] h-[332px] flex items-center">
    <div class="w-[1440px] mx-auto flex items-center justify-center">
      <div class="basis-[300px] shrink-0">
        <img
          src="https://hx-mp-res.hitrips.cn/ayh-web/logo.png"
          alt=""
          class="h-[28px]"
        />
        <div class="mt-[16px] text-[14px]">解锁快乐新方式，让旅游成为值得深耕的事业</div>
      </div>
      <div class="flex-auto w-0 flex items-start gap-[84px] justify-end">
        <div class="flex flex-col gap-[18px]">
          <div class="text-[#07080A]">产品</div>
          <div
            @click="goHome"
            class="hover:text-[rgb(var(--arcoblue-6))] cursor-pointer"
          >
            酒店
          </div>
        </div>
        <div class="flex flex-col gap-[18px]">
          <div class="text-[#07080A]">联系方式</div>
          <div>电话 18559660002</div>
          <div>邮箱 18559660002@163.com</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const router = useRouter()

const goHome = () => {
  router.push('/')
}
</script>
