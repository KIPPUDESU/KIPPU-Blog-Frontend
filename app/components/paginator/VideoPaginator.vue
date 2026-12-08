<template>
<!-- 分页按钮 -->
<nav aria-label="视频分页"
class="
flex w-full justify-center">
    <div 
    class="
    transition-all duration-600 ease-in-out
    gap-2 p-3 sm:px-6 lg:gap-4 lg:px-10 lg:py-4
    flex w-full items-center justify-between"
    >
        <!-- 左 -->
        <div 
        class="
        transition-all duration-500 ease-in-out
        relative flex flex-1 min-w-0 max-w-56 h-11 lg:flex-initial lg:w-56 lg:h-12
        lg:hover:w-54 lg:hover:h-13">
            <button 
            type="button" :disabled="PageNum === 0" @click="$emit('subPage')"
            class="
            transition-all duration-500 ease-in-out
            flex flex-nowrap w-full h-full 
            items-center justify-center 
            text-sm sm:text-base lg:text-[18px] text-blue-700 lg:text-blue-300 font-bold bg-gray-50
            lg:hover:text-[20px] hover:text-gray-500 hover:shadow-lg
            cursor-pointer disabled:cursor-default max-lg:disabled:opacity-55
            gap-1.5 sm:gap-3 lg:gap-4 lg:hover:gap-6
            ring-2 lg:ring-4 ring-pink-200/50"
            :class="ChengeStore.PlaneOrSolid?
            'shadow-none rounded-none' : 
            'shadow-md rounded-lg'">
                <!-- ← ← ← -->
                <svg 
                xmlns="http://www.w3.org/2000/svg" 
                xmlns:xlink="http://www.w3.org/1999/xlink" 
                viewBox="0 0 256 512"
                class="w-2 sm:w-3">
                    <path d="M31.7 239l136-136c9.4-9.4 24.6-9.4 33.9 0l22.6 22.6c9.4 9.4 9.4 24.6 0 33.9L127.9 256l96.4 96.4c9.4 9.4 9.4 24.6 0 33.9L201.7 409c-9.4 9.4-24.6 9.4-33.9 0l-136-136c-9.5-9.4-9.5-24.6-.1-34z" fill="currentColor">
                    </path>
                </svg>
            上一页</button>
        </div>
        <!-- 占位分隔图片 -->
        <div 
        class="
        flex shrink-0 justify-center w-10 h-14 sm:w-16 sm:h-20 lg:w-auto lg:h-24 lg:shrink">
        <img
        class="h-full object-contain"
        src="/img/egupizaa.png" alt="">
        </div>
        <!-- 右 -->
        <div 
        class="
        transition-all duration-500 ease-in-out
        relative flex flex-1 min-w-0 max-w-56 h-11 lg:flex-initial lg:w-56 lg:h-12
        lg:hover:w-54 lg:hover:h-13">
            <button 
            type="button" :disabled="!hasNext" @click="$emit('addPage')"
            class="
            transition-all duration-500 ease-in-out
            flex flex-nowrap w-full h-full 
            items-center justify-center 
            text-sm sm:text-base lg:text-[18px] text-blue-700 lg:text-blue-300 font-bold bg-gray-50
            lg:hover:text-[20px] hover:text-gray-500 hover:shadow-lg
            cursor-pointer disabled:cursor-default max-lg:disabled:opacity-55
            gap-1.5 sm:gap-3 lg:gap-4 lg:hover:gap-6
            ring-2 lg:ring-4 ring-pink-200/50"
            :class="ChengeStore.PlaneOrSolid?
            'shadow-none rounded-none' : 
            'shadow-md rounded-lg'">
            下一页 
            <!-- → → → -->
                <svg 
                xmlns="http://www.w3.org/2000/svg" 
                xmlns:xlink="http://www.w3.org/1999/xlink" 
                viewBox="0 0 256 512"
                class="w-2 sm:w-3">
                <path d="M224.3 273l-136 136c-9.4 9.4-24.6 9.4-33.9 0l-22.6-22.6c-9.4-9.4-9.4-24.6 0-33.9l96.4-96.4l-96.4-96.4c-9.4-9.4-9.4-24.6 0-33.9L54.3 103c9.4-9.4 24.6-9.4 33.9 0l136 136c9.5 9.4 9.5 24.6.1 34z" fill="currentColor">
                </path></svg>
            </button>
        </div>
    </div>
</nav>
</template>

<script setup lang="ts">
import { useTestStore } from '#imports';

defineProps<{ 
    PageNum: number;
    hasNext: boolean;
}>();

defineEmits(['subPage', 'addPage']);

const ChengeStore = useTestStore();
</script>