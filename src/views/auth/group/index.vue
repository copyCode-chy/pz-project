<template>
  <el-button @click="dialogFormVisible = true">打开</el-button>
  <el-dialog v-model="dialogFormVisible" title="添加权限" width="500" :before-close="beforeClose">
    <el-form ref="formRef" label-width="100px" label-position="left" :model="form" :rules="rules">
      <el-form-item prop="id" v-show=false>
        <el-input v-model="form.id" />
      </el-form-item>
      <el-form-item label="名称" prop="name">
        <el-input v-model="form.name" placeholder="请填写权限名称" />
      </el-form-item>
      <el-form-item label="权限" prop="permissions">
        <el-tree ref="treeRef" style="max-width:600px;" :data="permissions" node-key="id" show-checkbox
          :default-checked-keys="defaultKeys" :default-expanded-keys="[2]" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button type="primary" @click="confirm(formRef)">确定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import { userGetMenu, userSetMenu, menuList } from '@/api'

// 获取菜单权限数据
onMounted(() => {
  userGetMenu().then(({ data }) => {
    permissions.value = data.data
    console.log(data);
  })

  getMenuList()
})

// 页码
const paginationData = reactive({
  pageNum: 1,
  pageSize: 10,
})

const getMenuList = () => {
  menuList(paginationData).then((data) => {
    console.log(data);
    console.log('1111');

  })
}

// 控制添加权限对话框显示隐藏
const dialogFormVisible = ref(false);
// form的数据
const form = reactive({
  id: '',
  name: '',
  permissions: '',
})
// tree的数据
const permissions = ref([])

// 对话框关闭前设置dialogFormVisible为false
const beforeClose = () => {
  dialogFormVisible.value = false
};

// 树形选项默认选中数组
const defaultKeys = [4, 5]
// 获取tree组件的实例
const treeRef = ref(null)
// 获取el-form的组件实例
const formRef = ref(null)

// 校验规则
const rules = reactive({
  name: [{ required: true, message: '请输入权限名称', trigger: 'blur' }]
})
// 确认提交
const confirm = async (formRef) => {
  if (!formRef) return
  await formRef.validate((valid, fields) => {
    if (valid) {
      const permissions = JSON.stringify(treeRef.value.getCheckedKeys())
      userSetMenu({ name: form.name, permissions, id: form.id }).then((data) => {
        console.log(data);
      })
    } else {
      console.log('error sunmit', fields);
    }
  })
}
</script>

<style scoped lang="scss"></style>