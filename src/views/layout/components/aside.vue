// 侧边栏组件
<template>
  <el-menu :default-active="defaultActive" class="aside-containner" router active-text-color="#ffd04b"
    background-color="#545c64" text-color="#fff" :collapse="isCollapse">
    <p class="menu-title">{{ isCollapse ? 'DIDI' : 'DIDI陪诊' }}</p>

    <!-- 侧边栏菜单组件 -->
    <treeMenu :menuData="menuData" :index="1" />
  </el-menu>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useRouter } from 'vue-router'
import treeMenu from '@/components/treeMenu.vue'
import { useStore } from 'vuex'

const route = useRoute()
const router = useRouter()
// 创建vuex仓库实例
const store = useStore()

// 通过计算属性将vuex中的isCollapse状态映射到组件的isCollapse属性
const isCollapse = computed(() => store.state.menu.isCollapse)

// 获取并存储菜单的路由meta数据
const menuData = router.options.routes[0].children

// 设置默认激活的菜单项
const defaultActive = ref('/dashboard')

// 监听路由变化，更新激活的菜单项 
onMounted(() => {
  // 初始时设置当前路由对应的菜单项为激活状态
  defaultActive.value = route.path
})

// 监听路由变化，实时更新激活的菜单项
const currentRoutePath = computed(() => route.path)

// 当路由变化时，更新默认激活的菜单项
// 注意：Element Plus的el-menu组件会自动处理路由变化，这里主要是为了初始加载时的设置
</script>

<style lang="scss" scoped>
.aside-containner {
  height: 100%;
  overflow: hidden;
  transition: none;

  .menu-title {
    height: 50px;
    font-size: 20px;
    color: #fff;
    line-height: 50px;
    white-space: nowrap;
    text-align: center;
  }
}
</style>