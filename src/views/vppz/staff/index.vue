<template>
  <div class="staff-container">
    <h1>陪护管理</h1>
    <div class="staff-actions">
      <el-button type="primary" @click="handleAddStaff">创建陪护师</el-button>
    </div>
    <el-form :inline="true" :model="searchForm" class="demo-form-inline">
      <el-form-item label="姓名">
        <el-input v-model="searchForm.name" placeholder="请输入姓名"></el-input>
      </el-form-item>
      <el-form-item label="状态">
        <el-select v-model="searchForm.status" placeholder="请选择状态">
          <el-option label="全部" value=""></el-option>
          <el-option label="启用" value="1"></el-option>
          <el-option label="禁用" value="0"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="handleSearch">查询</el-button>
      </el-form-item>
    </el-form>
    <el-table :data="staffList" style="width: 100%">
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="name" label="姓名" />
      <el-table-column prop="phone" label="手机号" />
      <el-table-column prop="age" label="年龄" width="80" />
      <el-table-column prop="gender" label="性别" width="80" />
      <el-table-column prop="experience" label="工作经验" />
      <el-table-column prop="status" label="状态" />
      <el-table-column label="操作" width="150" fixed="right">
        <template #default="scope">
          <el-button link type="primary" @click="handleEditStaff(scope.row)">编辑</el-button>
          <el-button link :type="scope.row.status === '启用' ? 'danger' : 'success'" @click="handleToggleStatus(scope.row)">
            {{ scope.row.status === '启用' ? '禁用' : '启用' }}
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <div class="staff-description">
      <p>陪护师可以进行创建和修改，设置对应生效状态控制C端选择</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// 搜索表单数据
const searchForm = ref({
  name: '',
  status: ''
})

// 陪护师列表数据
const staffList = ref([
  // 这里可以添加模拟数据
  // { id: 1, name: '张三', phone: '13800138000', age: 35, gender: '男', experience: '5年', status: '启用' }
])

// 处理搜索
const handleSearch = () => {
  // 实现搜索逻辑
  console.log('搜索陪护师', searchForm.value)
}

// 处理新增陪护师
const handleAddStaff = () => {
  // 实现新增陪护师的逻辑
  console.log('新增陪护师')
}

// 处理编辑陪护师
const handleEditStaff = (row) => {
  // 实现编辑陪护师的逻辑
  console.log('编辑陪护师', row)
}

// 处理切换状态
const handleToggleStatus = (row) => {
  // 实现切换状态的逻辑
  console.log('切换状态', row)
}
</script>

<style scoped lang="scss">
.staff-container {
  height: 100%;
  padding: 20px;
  background-color: #f5f7fa;
  overflow-y: auto;
  
  h1 {
    margin-bottom: 20px;
    color: #303133;
  }
  
  .staff-actions {
    margin-bottom: 20px;
  }
  
  .demo-form-inline {
    margin-bottom: 20px;
  }
  
  .staff-description {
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