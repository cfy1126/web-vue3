<template>
  <div class="page-sub-header">
    <div class="page-sub-header-left">
      <left-outlined class="page-sub-header-back" @click="emit('close')" />
      <span class="page-sub-header-title">{{ title }}</span>
    </div>
    <a-button @click="emit('close')">取消</a-button>
  </div>
</template>

<script lang="ts" setup>
import { LeftOutlined } from '@ant-design/icons-vue';

defineProps<{ title: string }>();
const emit = defineEmits<{ (e: 'close'): void }>();
</script>

<style scoped>
.page-sub-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 4px 6px;
  border-bottom: 1px solid #f0f0f0;
  margin-bottom: 4px;
  background-color: #fff;
}
.page-sub-header-left {
  display: flex;
  align-items: center;
  gap: 8px;
}
.page-sub-header-back {
  cursor: pointer;
  font-size: 14px;
  color: rgba(0, 0, 0, 0.65);
}
.page-sub-header-back:hover {
  color: var(--ant-primary-color, #1890ff);
}
.page-sub-header-title {
  font-size: 15px;
  font-weight: 500;
}
</style>
