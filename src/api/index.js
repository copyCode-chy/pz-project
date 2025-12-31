import http from '@/utils/request'

// 获取验证码
export const getCode = (data) => {
  return http({
    url: '/get/code',
    method: 'post',
    data: data
  })
}

// 注册账号验证码验证
export const verifyCode = (data) => {
  return http({
    url: '/user/authentication',
    method: 'post',
    data: data
  })
}

// 登录
export const login = (data) => {
  return http({
    url: '/login',
    method: 'post',
    data: data
  })
}

// 账号管理列表
export const authAdmin = (data) => {
  return http({
    url: '/auth/admin',
    params: data
  })
}

// 获取菜单权限数据
export const userGetMenu = () => {
  return http({
    url: '/user/getmenu',
    method: 'get',
  })
}

// 权限修改
export const userSetMenu = (data) => {
  return http({
    url: '/user/setmenu',
    method: 'post',
    data
  })
}

// 获取菜单权限列表
export const menuList = (params) => {
  return http({
    url: '/menu/list',
    method: 'get',
    params
  })
}