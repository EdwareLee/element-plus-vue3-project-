<template>
  <div class="app-container">
    <!-- 顶部导航栏 -->
    <el-header class="app-header">
      <div class="logo">
        <el-icon :size="24">
          <Document />
        </el-icon>
        <span class="logo-text">我的日记本</span>
      </div>
      
      <el-menu 
        :default-active="activeRoute" 
        mode="horizontal" 
        @select="handleMenuSelect"
        background-color="#f5f7fa"
        text-color="#333"
        active-text-color="#409eff"
      >
        <el-menu-item index="/">首页</el-menu-item>
        <el-menu-item index="/diary-list">日记列表</el-menu-item>
        <el-menu-item index="/add-diary">添加日记</el-menu-item>
        <el-menu-item index="/about">关于</el-menu-item>
      </el-menu>
    </el-header>

    <!-- 主要内容区域 -->
    <el-main class="app-main">
      <router-view />
    </el-main>

    <!-- 页脚 -->
    <el-footer class="app-footer">
      <p>© 2023 我的日记本 - 用Vue3 + Element Plus构建</p>
    </el-footer>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Document } from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()
const activeRoute = ref(route.path)

// 监听路由变化，更新活跃菜单
watch(
  () => route.path,
  (newPath) => {
    activeRoute.value = newPath
  }
)

// 处理菜单选择事件
const handleMenuSelect = (path) => {
  router.push(path)
}
</script>

<style scoped>
.app-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.app-header {
  display: flex;
  align-items: center;
  padding: 0 20px;
  background-color: #f5f7fa;
  border-bottom: 1px solid #e8e8e8;
}

.logo {
  display: flex;
  align-items: center;
  margin-right: 40px;
  font-weight: bold;
  color: #409eff;
}

.logo-text {
  margin-left: 8px;
  font-size: 18px;
}

.app-main {
  flex: 1;
  padding: 20px;
  background-color: #f5f7fa;
}

.app-footer {
  text-align: center;
  padding: 10px 0;
  font-size: 14px;
  color: #666;
  border-top: 1px solid #e8e8e8;
}
</style>
