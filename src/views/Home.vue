<template>
  <div class="home-container">
    <el-card class="welcome-card">
      <div slot="header">
        <h2>欢迎使用我的日记本</h2>
      </div>
      
      <div class="welcome-content">
        <p>记录生活的点滴，珍藏美好的回忆</p>
        <div class="action-buttons">
          <el-button 
            type="primary" 
            icon="Edit" 
            @click="goToAddDiary"
          >
            写一篇日记
          </el-button>
          <el-button 
            type="success" 
            size="large" 
            @click="goToDiaryList"
            icon="Document"
            style="margin-left: 15px"
          >
            查看日记列表
          </el-button>
        </div>
      </div>
      
      <div class="stats-container">
        <el-row :gutter="20" style="margin-top: 30px;">
          <el-col :span="8">
            <el-card class="stat-card">
              <div class="stat-icon">
                <el-icon :size="32" color="#409eff">
                  <Document />
                </el-icon>
              </div>
              <div class="stat-info">
                <div class="stat-value">{{ totalDiaries }}</div>
                <div class="stat-label">总日记数</div>
              </div>
            </el-card>
          </el-col>
          <el-col :span="8">
            <el-card class="stat-card">
              <div class="stat-icon">
                <el-icon :size="32" color="#67c23a">
                  <Calendar />
                </el-icon>
              </div>
              <div class="stat-info">
                <div class="stat-value">{{ daysStreak }}</div>
                <div class="stat-label">连续记录(天)</div>
              </div>
            </el-card>
          </el-col>
          <el-col :span="8">
            <el-card class="stat-card">
              <div class="stat-icon">
                <el-icon :size="32" color="#e6a23c">
                  <Star />
                </el-icon>
              </div>
              <div class="stat-info">
                <div class="stat-value">{{ favoriteDiaries }}</div>
                <div class="stat-label">收藏日记</div>
              </div>
            </el-card>
          </el-col>
        </el-row>
      </div>
    </el-card>
    
    <!-- 最近日记预览 -->
    <el-card class="recent-diaries" style="margin-top: 20px;">
      <div slot="header">
        <h3>最近的日记</h3>
      </div>
      
      <div v-if="recentDiaries.length > 0" class="diary-preview-list">
        <el-timeline>
          <el-timeline-item 
            v-for="diary in recentDiaries" 
            :key="diary.id"
            :timestamp="formatDate(diary.date)"
            placement="top"
          >
            <el-card>
              <h4>{{ diary.title }}</h4>
              <p class="diary-excerpt">{{ diary.content.substring(0, 100) }}...</p>
              <el-button 
                type="text" 
                size="small" 
                @click="viewDiary(diary.id)"
              >
                查看全文
              </el-button>
            </el-card>
          </el-timeline-item>
        </el-timeline>
      </div>
      
      <div v-else class="no-diaries">
        <p>还没有记录日记哦，快去写第一篇吧！</p>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Document, Calendar, Star } from '@element-plus/icons-vue'

const router = useRouter()

// 模拟数据
const totalDiaries = ref(12)
const daysStreak = ref(5)
const favoriteDiaries = ref(3)

// 最近日记
const recentDiaries = ref([
  {
    id: 1,
    title: '今天的天气真好',
    content: '今天阳光明媚，和朋友一起去公园散步，感觉非常惬意。这是一个美好的周末，希望这样的好天气能持续下去...',
    date: '2023-11-10',
    isFavorite: true
  },
  {
    id: 2,
    title: '学习Vue3的一天',
    content: '今天学习了Vue3的Composition API，感觉比Options API更加灵活。特别是setup语法糖，让代码变得更加简洁...',
    date: '2023-11-09',
    isFavorite: false
  },
  {
    id: 3,
    title: '尝试做了新菜式',
    content: '今天尝试做了红烧肉，虽然过程有点曲折，但结果还不错。家人都说好吃，下次可以再改进一下做法...',
    date: '2023-11-08',
    isFavorite: true
  }
])

// 格式化日期
const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('zh-CN', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  })
}

// 导航方法
const goToAddDiary = () => {
  router.push('/add-diary')
}

const goToDiaryList = () => {
  router.push('/diary-list')
}

const viewDiary = (id) => {
  // 实际项目中这里应该跳转到日记详情页
  router.push(`/diary-list?id=${id}`)
}
</script>

<style scoped>
.home-container {
  max-width: 1200px;
  margin: 0 auto;
}

.welcome-card {
  text-align: center;
  padding: 30px 0;
}

.welcome-content {
  margin: 20px 0;
}

.welcome-content p {
  font-size: 18px;
  color: #666;
  margin-bottom: 30px;
}

.action-buttons {
  display: flex;
  justify-content: center;
}

.stat-card {
  display: flex;
  align-items: center;
  padding: 15px;
}

.stat-icon {
  margin-right: 15px;
}

.stat-value {
  font-size: 24px;
  font-weight: bold;
  color: #333;
}

.stat-label {
  color: #666;
  font-size: 14px;
}

.recent-diaries {
  padding-bottom: 20px;
}

.diary-preview-list {
  margin-top: 10px;
}

.diary-excerpt {
  color: #666;
  margin: 10px 0;
  line-height: 1.6;
}

.no-diaries {
  text-align: center;
  padding: 30px 0;
  color: #999;
}
</style>
