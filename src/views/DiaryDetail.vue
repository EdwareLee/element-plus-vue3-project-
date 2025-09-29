<template>
  <div class="diary-detail-container">
    <!-- 返回按钮 -->
    <el-button 
      @click="goBack" 
      style="margin-bottom: 20px"
      icon="ArrowLeft"
    >
      返回列表
    </el-button>

    <!-- 日记卡片 -->
    <el-card v-if="diary" class="diary-card">
      <div slot="header" class="diary-header">
        <div class="header-content">
          <h1 class="diary-title">{{ diary.title }}</h1>
          <div class="diary-meta">
            <span class="date">{{ formatDate(diary.date) }}</span>
            <el-tag :type="moodType" class="mood-tag">{{ diary.mood }}</el-tag>
            <span class="id">ID: {{ diary.id }}</span>
          </div>
        </div>
      </div>

      <div class="diary-content">
        <!-- 内容为空时的提示 -->
        <div v-if="!diary.content" class="empty-content">
          <el-empty description="这篇日记没有内容"></el-empty>
        </div>
        
        <!-- 日记内容（用pre保持换行和空格） -->
        <pre v-else>{{ diary.content }}</pre>
      </div>

      <div class="diary-actions" slot="footer">
        <el-button 
          type="primary" 
          @click="goToEdit"
          icon="Edit"
        >
          编辑日记
        </el-button>
        <el-button 
          type="danger" 
          @click="handleDelete"
          icon="Delete"
        >
          删除日记
        </el-button>
      </div>
    </el-card>

    <!-- 日记不存在时的提示 -->
    <el-empty v-else description="未找到该日记" class="empty-diary">
      <el-button @click="goBack">返回列表</el-button>
    </el-empty>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessageBox, ElMessage } from 'element-plus'
import { ArrowLeft, Edit, Delete } from '@element-plus/icons-vue'

// 获取路由参数和路由实例
const route = useRoute()
const router = useRouter()

// 日记数据
const diary = ref(null)

// 根据心情获取标签类型
const moodType = computed(() => {
  if (!diary.value) return ''
  switch (diary.value.mood) {
    case '开心': return 'success'
    case '平静': return 'info'
    case '难过': return 'danger'
    case '愤怒': return 'warning'
    default: return 'primary'
  }
})

// 格式化日期显示
const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long'
  })
}

// 加载日记详情
const loadDiary = () => {
  try {
    // 从路由参数获取日记ID
    const { id } = route.params
    // 从本地存储获取所有日记
    const savedDiaries = localStorage.getItem('diaries')
    if (savedDiaries) {
      const diaries = JSON.parse(savedDiaries)
      // 查找当前ID对应的日记
      const found = diaries.find(d => d.id === Number(id))
      diary.value = found
    }
  } catch (error) {
    console.error('加载日记详情失败:', error)
    ElMessage.error('加载日记失败')
  }
}

// 页面加载时获取日记数据
onMounted(() => {
  loadDiary()
})

// 返回列表页
const goBack = () => {
  router.push('/diary-list')
}

// 跳转到编辑页
const goToEdit = () => {
  router.push({ name: 'EditDiary', params: { id: diary.value.id } })
}

// 删除当前日记
const handleDelete = () => {
  ElMessageBox.confirm(
    '确定要删除这篇日记吗？此操作不可恢复。',
    '删除确认',
    {
      confirmButtonText: '确认',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(() => {
    try {
      // 获取所有日记
      const savedDiaries = localStorage.getItem('diaries')
      if (savedDiaries) {
        let diaries = JSON.parse(savedDiaries)
        // 过滤掉当前日记
        diaries = diaries.filter(d => d.id !== diary.value.id)
        // 保存更新后的数据
        localStorage.setItem('diaries', JSON.stringify(diaries))
        ElMessage.success('日记已删除')
        // 跳回列表页
        goBack()
      }
    } catch (error) {
      console.error('删除日记失败:', error)
      ElMessage.error('删除失败')
    }
  }).catch(() => {
    ElMessage.info('已取消删除')
  })
}
</script>

<style scoped>
.diary-detail-container {
  max-width: 800px;
  margin: 20px auto;
  padding: 0 20px;
}

.diary-card {
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.diary-header {
  border-bottom: 1px solid #eee;
  padding-bottom: 15px;
}

.diary-title {
  margin: 0 0 15px 0;
  color: #333;
  font-weight: 600;
}

.diary-meta {
  display: flex;
  align-items: center;
  gap: 15px;
  color: #666;
  font-size: 14px;
}

.mood-tag {
  margin: 0 5px;
}

.diary-content {
  padding: 20px 0;
  min-height: 300px;
  line-height: 1.8;
  font-size: 16px;
  color: #333;
}

.diary-content pre {
  white-space: pre-wrap; /* 保留换行和空格，自动换行 */
  word-wrap: break-word;
  margin: 0;
  font-family: inherit;
}

.empty-content {
  padding: 50px 0;
  text-align: center;
}

.empty-diary {
  margin: 50px 0;
}

.diary-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  border-top: 1px solid #eee;
  padding-top: 15px;
}
</style>
