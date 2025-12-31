<template>
  <el-row class="login-container" justify="center" :align="'middle'">
    <el-card>
      <template #header>
        <div class="card-header">
          <img src=" ../../assets/imgs/login-head.png" alt="">
        </div>
      </template>
      <div class="jump-link">
        <el-link type="primary" size="small" href="#" @click="handleChange">{{ formType === 0 ? '注册账号' : '返回登录'
        }}</el-link>
      </div>
      <el-form :model="loginForm" :rules="rules" ref="ruleFormRef">
        <el-form-item prop="userName">
          <el-input v-model="loginForm.userName" placeholder="手机号" type="text" :prefix-icon="UserFilled">
          </el-input>
        </el-form-item>
        <el-form-item prop="passWord">
          <el-input v-model="loginForm.passWord" placeholder="密码" type="password" :prefix-icon="Lock">
          </el-input>
        </el-form-item>
        <el-form-item prop="validCode" v-show="formType === 1">
          <el-input v-model="loginForm.validCode" placeholder="验证码" type="password" :prefix-icon="Lock">
            <template #append>
              <el-button @click="countdownChange">{{ countdown.validText }}</el-button>
            </template>
          </el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="submitForm(ruleFormRef)" style="width: 100%;">
            {{ formType ? '注册账号' : '登录' }}
          </el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </el-row>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { UserFilled, Lock } from '@element-plus/icons-vue'
import { getCode, verifyCode, login } from '@/api'
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'
const router = useRouter()

// 登录/注册表单数据
const loginForm = reactive({
  userName: '',
  passWord: '',
  validCode: ''
})

// 验证码与倒计时数据
const countdown = reactive({
  validText: '获取验证码',
  time: 60
})

// 切换表单(0登录  1注册)
const formType = ref(0)
// 将当前表单类型存储到localStorage
localStorage.setItem("form_type", formType.value)

// 区分是否正在发送验证码
const sending = ref(false)

// 表单校验实例
const ruleFormRef = ref(null)

// 正则表达式
// 手机号
const phoneReg = /^1(3[0-9]|4[01456879]|5[0-35-9]|6[2567]|7[0-8]|8[0-9]|9[0-35-9])\d{8}$/
// 密码
const passReg = /^[a-zA-Z0-9_-]{4,16}$/

// 点击切换登录和注册
const handleChange = () => {
  formType.value = formType.value === 0 ? 1 : 0
  // 更新localStorage中的表单类型
  localStorage.setItem("form_type", formType.value)
}

// 验证码倒计时
const countdownChange = () => {
  // 如果正在发送验证码，不做处理
  if (sending.value) return

  // 1.判断手机号是否正确
  if (!loginForm.userName || !phoneReg.test(loginForm.userName)) {
    ElMessage({
      message: '请检查手机号',
      type: 'warning',
    })
    return
  } else if (!loginForm.passWord) {
    ElMessage({
      message: '请输入密码',
      type: 'warning',
    })
    return
  }

  // 2.防止重复点击获取验证码
  if (countdown.time > 0 && countdown.time < 60) return

  // 标记正在发送验证码
  sending.value = true

  // 3.发送验证码请求
  getCode({ tel: loginForm.userName }).then(({ data }) => {
    // 如果发送成功
    if (data.code === 10000) {
      ElMessage.success(data.msg)
      // 倒计时
      const timer = setInterval(() => {
        // 4.判断定时器是否小于等于0
        if (countdown.time <= 0) {
          clearInterval(timer)
          countdown.time = 60
          countdown.validText = '获取验证码'
          sending.value = false
          return
        } else {
          countdown.time--
          countdown.validText = `${countdown.time}秒后重新获取`
        }
      }, 1000)
    } else {
      // 发送失败允许再次发送
      sending.value = false
    }
  }).catch(() => {
    // 请求异常也可以再次发送
    sending.value = false
  })
}
// 校验规则
// 手机号校验函数
const validateUser = (rule, value, callback) => {
  if (value === '') {
    callback(new Error('请输入手机号'))
  } else {
    phoneReg.test(value) ? callback() : callback(new Error('请输入正确的手机号'))
  }
}
// 密码校验函数
const validatePass = (rule, value, callback) => {
  if (value === '') {
    callback(new Error('请输入密码'))
  } else {
    passReg.test(value) ? callback() : callback(new Error('请输入4-16位字母、数字、下划线或短横线'))
  }
}
// 表单校验
const rules = reactive({
  userName: [{ validator: validateUser, trigger: 'blur' }],
  passWord: [{ validator: validatePass, trigger: 'blur' }],
  // validCode: [{ validator: validateCode, trigger: 'blur' }],
})

// 点击登录/注册表单自动校验
const submitForm = async (formEl) => {
  // 如果表单实例不存在，直接返回
  if (!formEl) return
  await formEl.validate((valid, fields) => {
    // 通过则注册
    if (valid) {
      console.log('submit!')
      // 判断是注册页还是登录页
      // 注册页
      if (formType.value) {
        // 发送注册校验请求
        verifyCode(loginForm).then(({ data }) => {
          if (data.code === 10000) {
            console.log(data);

            ElMessage.success("注册成功，跳转登录页")
            // 注册成功则转到登录页
            formType.value = 0
          }
        })
      } else {
        // 发送登录校验请求
        login(loginForm).then(({ data }) => {
          if (data.code === 10000) {
            console.log(data);

            ElMessage.success("登录成功")
            // 保存token与用户数据到本地
            localStorage.setItem("pz_token", data.data.token)
            localStorage.setItem("pz_userInfo", JSON.stringify(data.data.userInfo))
            // 登录成功后跳转到首页
            router.push('/')
          }
        })
      }
    }
  })
}
</script>

<style lang="scss" scoped>
:deep(.el-card__header) {
  padding: 0;
}

.login-container {
  height: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;

  .card-header {
    background-color: #a2b4eb;

    img {
      width: 430px;
    }
  }

  .jump-link {
    text-align: right;
    margin-bottom: 10px;
  }
}
</style>