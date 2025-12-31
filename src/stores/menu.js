const state = {
  isCollapse: false,
  selectMenu: []
}

const mutations = {
  // 切换菜单折叠状态
  collapseMenu(state) {
    state.isCollapse = !state.isCollapse
  },
  // 删除标签页
  closeTab(state, payload) {
    state.selectMenu = state.selectMenu.filter(item => item.path !== payload.path)
  },
  // 防止重复添加
  addMenu(state, payload) {
    if (state.selectMenu.findIndex(item => item.path === payload.path) === -1) {
      state.selectMenu.push(payload)
    }
  }
}

export default {
  namespaced: true,
  state,
  mutations
}