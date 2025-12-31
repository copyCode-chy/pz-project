// 主内容区域组件
<template>
  <div class="main-container">
    <router-view></router-view>
  </div>
</template>

<script setup>
// main组件作为路由视图的容器
</script>

<style scoped lang="scss">
.main-container {
  height: 100%;
  padding: 20px;
  background-color: #f5f7fa;
  overflow-y: auto;
}
</style>