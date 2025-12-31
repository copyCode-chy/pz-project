// 头部组件
<template>
  <div class="header-container">
    <div class="header-left">
      <!-- 收起侧边栏 -->
      <el-icon class="icon" size="20" @click="store.commit('menu/collapseMenu')">
        <!-- 使用动态组件 切换侧边栏收起状态图标 -->
        <component :is="!store.state.menu.isCollapse ? 'Fold' : 'Expand'" />
      </el-icon>
      <ul class="flex-box">
        <li v-for="(item, index) in selectMenu" :key="item.path" class="tab flex-box"
          :class="{ active: route.path === item.path }">
          <div @click="handleClick(item)" style="height: 100%;">
            <el-icon size="15">
              <component :is="item.icon" />
            </el-icon>
            <a class="title">{{ item.name }}</a>
          </div>
          <el-icon size="15" class="close-icon" @click="closeTab(item, index)">
            <Close />
          </el-icon>
        </li>
      </ul>
    </div>
    <div class="header-right">
      <el-dropdown placement="top-start">
        <span class="el-dropdown-link flex-box">
          <el-avatar :icon="UserFilled" />
          <p class="username">admin</p>
        </span>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item>退出</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useStore } from 'vuex';

const router = useRouter();
const route = useRoute();

const store = useStore();
const selectMenu = computed(() => store.state.menu.selectMenu)

// 路由跳转
const handleClick = (item) => {
  router.push(item.path)
}

// 删除标签页
const closeTab = (item, index) => {
  store.commit('menu/closeTab', item)
  // 如果删除的非当前页
  if (route.path !== item.path) {
    return
  }
  const selectMenuData = selectMenu.value
  // 判断删除的是最后一项还是其余位置
  // 若为最后一项
  if (index === selectMenuData.length) {
    // 如果tab只剩下一个元素
    if (!selectMenuData.length) {
      router.push('/')
    } else {
      // 如果还剩余两个以上的元素，那么就跳转到前一个元素
      router.push({
        path: selectMenuData[index - 1].path
      })
    }
  } else {
    //如果删除的是其余位置的元素，则跳转后一个元素
    router.push({
      path: selectMenuData[index].path
    })
  }
}

</script>

<style lang="scss" scoped>
.flex-box {
  display: flex;
  align-items: center;
}

.active {
  background-color: #f0f3f6;
  color: #409eff;
}

.header-container {
  height: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-right: 25px;
  background-color: #fff;

  .header-left {
    height: 100%;
    display: flex;
    align-items: center;

    .icon {
      width: 45px;
      height: 100%;
      cursor: pointer;
    }

    ul {
      height: 100%;

      .tab {
        height: 100%;
        cursor: pointer;

        .el-icon {
          height: 100%;
          padding: 0 10px;
        }

        &:hover {
          background-color: #f0f3f6;

          .close-icon {
            visibility: visible;
          }
        }

        .close-icon {
          height: max-content;
          visibility: hidden;

          &:hover {
            color: red;
          }
        }
      }
    }
  }

  .header-right {
    .el-dropdown-link {
      .username {
        margin-left: 10px;
      }
    }
  }
}
</style>