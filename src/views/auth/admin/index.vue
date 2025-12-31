<template>
  <div class="admin-container">
    <h1>账号管理</h1>
    <div class="admin-actions">
      <el-button type="primary" @click="handleAddAdmin">新增管理员</el-button>
    </div>
    <el-table :data="adminList" style="width: 100%">
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="username" label="用户名" />
      <el-table-column prop="realName" label="真实姓名" />
      <el-table-column prop="role" label="角色" />
      <el-table-column prop="status" label="状态" />
      <el-table-column prop="createTime" label="创建时间" />
      <el-table-column label="操作" width="150" fixed="right">
        <template #default="scope">
          <el-button link type="primary" @click="handleEditAdmin(scope.row)">编辑</el-button>
          <el-button link type="danger" @click="handleDeleteAdmin(scope.row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <div class="admin-description">
      <p>管理员可以进行编辑，权限修改后需要登出才会生效</p>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { authAdmin } from '@/api'
import { onMounted } from 'vue'

const paginationData = reactive({
  pageNum: 1,
  pageSize: 10,
})

onMounted(() => {
  authAdmin(paginationData).then(({ data }) => {
    console.log('管理员列表=', data);
  })
})
// // 模拟管理员数据
// const adminList = ref([
//   // 这里可以添加模拟数据
//   // { id: 1, username: 'admin', realName: '管理员', role: '超级管理员', status: '启用', createTime: '2023-01-01' }
// ])

// // 处理新增管理员
// const handleAddAdmin = () => {
//   // 实现新增管理员的逻辑
//   console.log('新增管理员')
// }

// // 处理编辑管理员
// const handleEditAdmin = (row) => {
//   // 实现编辑管理员的逻辑
//   console.log('编辑管理员', row)
// }

// // 处理删除管理员
// const handleDeleteAdmin = (row) => {
//   // 实现删除管理员的逻辑
//   console.log('删除管理员', row)
// }
</script>

<style scoped lang="scss">
.admin-container {
  height: 100%;
  padding: 20px;
  background-color: #f5f7fa;
  overflow-y: auto;

  h1 {
    margin-bottom: 20px;
    color: #303133;
  }

  .admin-actions {
    margin-bottom: 20px;
  }

  .admin-description {
    margin-top: 20px;
    padding: 10px;
    background: white;
    border-radius: 8px;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);

    p {
      color: #606266;
      font-size: 14px;
    }
  }
}
</style>