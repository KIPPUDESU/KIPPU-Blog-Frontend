<template>
<div 
class="
 transition-all duration-600 linear
 pointer-events-none absolute z-20 -top-12 flex w-full justify-between"
:class="ChengeStore.PlaneOrSolid ?
 'h-[calc(100%+3rem)] bg-gray-100':
 'h-12 bg-gray-300/20'" 
 >
</div>
</template>

<script setup lang="ts">
// 全局
import { useTestStore } from '#imports'
const ChengeStore = useTestStore()

</script>