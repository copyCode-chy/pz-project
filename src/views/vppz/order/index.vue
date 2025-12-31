<template>
  <div class="order-container">
    <h1>订单管理</h1>
    <div class="order-actions">
      <el-button type="primary" @click="handleExport">导出订单</el-button>
    </div>
    <el-form :inline="true" :model="searchForm" class="demo-form-inline">
      <el-form-item label="订单号">
        <el-input v-model="searchForm.orderNo" placeholder="请输入订单号"></el-input>
      </el-form-item>
      <el-form-item label="状态">
        <el-select v-model="searchForm.status" placeholder="请选择状态">
          <el-option label="全部" value=""></el-option>
          <el-option label="待支付" value="0"></el-option>
          <el-option label="已支付" value="1"></el-option>
          <el-option label="已完成" value="2"></el-option>
          <el-option label="已取消" value="3"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="下单时间">
        <el-date-picker
          v-model="searchForm.dateRange"
          type="daterange"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          unlink-panels
        ></el-date-picker>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="handleSearch">查询</el-button>
      </el-form-item>
    </el-form>
    <el-table :data="orderList" style="width: 100%">
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="orderNo" label="订单号" />
      <el-table-column prop="patientName" label="患者姓名" />
      <el-table-column prop="patientPhone" label="患者电话" />
      <el-table-column prop="staffName" label="陪护师" />
      <el-table-column prop="amount" label="订单金额" />
      <el-table-column prop="orderTime" label="下单时间" />
      <el-table-column prop="status" label="订单状态" />
      <el-table-column label="操作" width="150" fixed="right">
        <template #default="scope">
          <el-button link type="primary" @click="handleViewDetail(scope.row)">查看详情</el-button>
          <el-button v-if="scope.row.status === '已支付'" link type="success" @click="handleCompleteOrder(scope.row)">完成陪护</el-button>
        </template>
      </el-table-column>
    </el-table>
    <div class="order-description">
      <p>C端下单后可以查看所有订单状态，已支付的订单可以完成陪护状态修改</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// 搜索表单数据
const searchForm = ref({
  orderNo: '',
  status: '',
  dateRange: []
})

// 订单列表数据
const orderList = ref([
  // 这里可以添加模拟数据
  // { id: 1, orderNo: 'ORD202301010001', patientName: '李四', patientPhone: '13900139000', staffName: '张三', amount: '1000', orderTime: '2023-01-01 10:00', status: '已支付' }
])

// 处理搜索
const handleSearch = () => {
  // 实现搜索逻辑
  console.log('搜索订单', searchForm.value)
}

// 处理导出订单
const handleExport = () => {
  // 实现导出订单的逻辑
  console.log('导出订单')
}

// 处理查看详情
const handleViewDetail = (row) => {
  // 实现查看详情的逻辑
  console.log('查看订单详情', row)
}

// 处理完成陪护
const handleCompleteOrder = (row) => {
  // 实现完成陪护的逻辑
  console.log('完成陪护', row)
}
</script>

<style scoped lang="scss">
.order-container {
  height: 100%;
  padding: 20px;
  background-color: #f5f7fa;
  overflow-y: auto;
  
  h1 {
    margin-bottom: 20px;
    color: #303133;
  }
  
  .order-actions {
    margin-bottom: 20px;
  }
  
  .demo-form-inline {
    margin-bottom: 20px;
  }
  
  .order-description {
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