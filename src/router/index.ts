import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import DiaryList from '../views/DiaryList.vue'
import AddDiary from '../views/AddDiary.vue'
import About from '../views/About.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: { title: '日记本 - 首页' }
  },
  {
    path: '/diary-list',
    name: 'DiaryList',
    component: DiaryList,
    meta: { title: '日记本 - 日记列表' }
  },
  {
    path: '/add-diary',
    name: 'AddDiary',
    component: AddDiary,
    meta: { title: '日记本 - 添加日记' }
  },
  {
    path: '/about',
    name: 'About',
    component: About,
    meta: { title: '日记本 - 关于' }
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

// 路由导航守卫，设置页面标题
router.beforeEach((to, from, next) => {
  if (to.meta.title) {
    document.title = to.meta.title as string
  }
  next()
})

export default router
