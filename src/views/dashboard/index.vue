<template>
  <div class="dashboard-container">
    <h1>控制台</h1>
    <div class="dashboard-stats">
      <div class="stat-card">
        <div class="stat-number">0</div>
        <div class="stat-label">待处理订单</div>
      </div>
      <div class="stat-card">
        <div class="stat-number">0</div>
        <div class="stat-label">今日订单</div>
      </div>
      <div class="stat-card">
        <div class="stat-number">0</div>
        <div class="stat-label">总用户数</div>
      </div>
    </div>
    <div class="dashboard-content">
      <p>用于展示当前系统中的统计数据、统计报表及重要实时数据</p>
    </div>
  </div>
</template>

<script setup>
// 这里可以添加控制台的逻辑代码

// 例如：引入需要的组件、数据、方法等

</script>

<style scoped lang="scss">
.dashboard-container {
  height: 100%;
  padding: 20px;
  background-color: #f5f7fa;
  overflow-y: auto;
  
  h1 {
    margin-bottom: 20px;
    color: #303133;
  }
  
  .dashboard-stats {
    display: flex;
    gap: 20px;
    margin-bottom: 20px;
    
    .stat-card {
      flex: 1;
      background: white;
      padding: 20px;
      border-radius: 8px;
      box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
      text-align: center;
      
      .stat-number {
        font-size: 28px;
        font-weight: bold;
        color: #409eff;
        margin-bottom: 5px;
      }
      
      .stat-label {
        color: #606266;
        font-size: 14px;
      }
    }
  }
  
  .dashboard-content {
    background: white;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
    
    p {
      color: #606266;
      line-height: 1.6;
    }
  }
}
</style>