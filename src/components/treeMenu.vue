<!-- 侧边栏菜单组件 -->
<template>
  <div v-for="item in props.menuData || []" :key="`${props.index}-${item.meta.id}`">
    <el-menu-item v-if="!item.children || item.children.length == 0" :index="`${props.index}-${item.meta.id}`"
      @click="handleClick(item, `${props.index} - ${item.meta.id}`)">
      <el-icon size="20">
        <component :is="item.meta.icon"></component>
      </el-icon>
      <span>{{ item.meta.name }}</span>
    </el-menu-item>
    <el-sub-menu v-else :index="`${props.index}-${item.meta.id}`">
      <template #title>
        <el-icon size="20">
          <component :is="item.meta.icon"></component>
        </el-icon>
        <span>{{ item.meta.name }}</span>
      </template>
      <treeMenu :index="`${props.index}-${item.meta.id}`" :menuData="item.children" />
    </el-sub-menu>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useStore } from 'vuex'

const store = useStore()
const router = useRouter()
const props = defineProps(['index', 'menuData'])

// 点击菜单
const handleClick = (item, active) => {
  // 防止重复添加
  store.commit('menu/addMenu', item.meta)
  router.push(item.meta.path)
}

console.log(props.menuData);

</script>

<style lang="scss" scoped>
// 修复图标和文字之间的间距
.el-menu-item,
.el-sub-menu__title {
  display: flex;
  align-items: center;

  .el-icon {
    margin-right: 20px;
  }
}

// 调整子菜单的样式
.el-sub-menu .el-menu {
  background-color: #48505a !important;
}
</style>