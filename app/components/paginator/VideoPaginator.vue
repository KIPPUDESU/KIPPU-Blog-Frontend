<template>
  <IllustratedPagination
    label="视频分页" image="/img/egupizaa.png"
    :first="PageNum === 0" :has-next="hasNext"
    @previous="emit('subPage')" @next="emit('addPage')"
  />
</template>

<script setup lang="ts">
defineProps<{ PageNum: number, hasNext: boolean }>()
const emit = defineEmits<{ subPage: [], addPage: [] }>()
</script>
