<script setup>
import Aside from './components/aside.vue'
import Header from './components/header.vue'
import Main from './components/main.vue'
import { useStore } from 'vuex'
const store = useStore()

</script>

<template>
  <div class="common-layout">
    <el-container>
      <el-aside :width="!store.state.menu.isCollapse ? '240px' : '64px'" class="aside-wrapper">
        <Aside></Aside>
      </el-aside>
      <el-container class="main-container">
        <el-header>
          <Header></Header>
        </el-header>
        <el-main>
          <Main></Main>
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<style scoped lang="scss">
.common-layout {
  height: 100%;

  .el-container {
    height: 100%;
    display: flex;
  }

  .aside-wrapper {
    overflow: hidden;
  }

  .main-container {
    flex: 1;
  }
}
</style>
