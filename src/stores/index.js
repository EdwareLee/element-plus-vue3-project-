// stores/index.js
import { createPinia } from 'pinia'
const pinia = createPinia()
export default pinia

// 定义一个 store（例如 user.js）
import { defineStore } from 'pinia'
export const useUserStore = defineStore('user', {
  state: () => ({ name: 'Vue3' }),
  actions: {
    setName(newName) {
      this.name = newName
    }
  }
})