// axios配置
import axios from "axios";
import { ElMessage } from 'element-plus'

// 创建axios实例
const http = axios.create({
  baseURL: "https://v3pz.itndedu.com/v3pz",
  timeout: 10000,
});

// 添加请求拦截器
http.interceptors.request.use(function (config) {
  // 在发送请求之前做些什么
  // 获取登录产生的token
  const token = localStorage.getItem("pz_token");
  // 有些接口需要token，有些不需要,因此创建一个“白名单”
  const whiteUrl = ['/get/code', '/user/authentication', '/login']
  // 判断是否需要token
  if (token && !whiteUrl.includes(config.url)) {
    // 如果需要token，将token添加到请求头
    config.headers['x-token'] = token;
  }

  return config;
}, function (error) {
  // 对请求错误做些什么
  return Promise.reject(error);
});

// 添加响应拦截器
http.interceptors.response.use(function (response) {
  // 2xx 范围内的状态码都会触发该函数。
  // 对响应数据做点什么
  if (response.data.code === -1) {
    // 登录页
    if (localStorage.getItem("form_type") === "0") {
      ElMessage.error(response.data.message)
    } else {
      // 注册页
      ElMessage.error(response.data.message.msg)
    }
  }
  // 如果token有误
  if (response.data.code === -2) {
    // 清除token和用户信息
    localStorage.removeItem("pz_token");
    localStorage.removeItem("pz_userInfo");
    // 跳转到登录页
    window.location.href = window.location.origin
  }

  return response;
}, function (error) {
  // 超出 2xx 范围的状态码都会触发该函数。
  // 对响应错误做点什么
  return Promise.reject(error);
});

export default http;