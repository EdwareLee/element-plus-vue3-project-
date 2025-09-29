<template>
  <div class="diary-list-container">
    <el-card>
      <div slot="header" class="card-header">
        <h2>我的日记列表</h2>
        <el-button 
          type="primary" 
          @click="goToAddDiary"
          icon="Plus"
        >
          新增日记
        </el-button>
      </div>
      
      <!-- 搜索和筛选 -->
      <div class="filter-bar">
        <el-input
          v-model="searchKeyword"
          placeholder="搜索日记标题或内容"
          prefix-icon="Search"
          style="width: 300px;"
          @keyup.enter="filterDiaries"
        ></el-input>
        
        <el-select 
          v-model="moodFilter" 
          placeholder="按心情筛选"
          style="width: 150px; margin-left: 15px;"
          @change="filterDiaries"
        >
          <el-option label="全部" value=""></el-option>
          <el-option label="开心" value="happy"></el-option>
          <el-option label="平静" value="calm"></el-option>
          <el-option label="难过" value="sad"></el-option>
          <el-option label="愤怒" value="angry"></el-option>
          <el-option label="焦虑" value="anxious"></el-option>
        </el-select>
        
        <el-checkbox 
          v-model="onlyShowFavorites" 
          @change="filterDiaries"
          style="margin-left: 15px;"
        >
          只看收藏
        </el-checkbox>
        
        <el-button 
          type="default" 
          @click="resetFilters"
          style="margin-left: 15px;"
        >
          重置筛选
        </el-button>
      </div>
      
      <!-- 日记列表 -->
      <div v-if="filteredDiaries.length > 0" class="diary-table-container">
        <el-table
          :data="filteredDiaries"
          border
          style="width: 100%; margin-top: 15px;"
        >
          <el-table-column
            prop="date"
            label="日期"
            width="150"
            :formatter="formatDate"
          ></el-table-column>
          <el-table-column
            prop="title"
            label="标题"
            min-width="200"
          ></el-table-column>
          <el-table-column
            prop="mood"
            label="心情"
            width="120"
          >
            <template #default="scope">
              <el-tag :type="getMoodTagType(scope.row.mood)">
                {{ scope.row.mood === 'happy' ? '开心' : 
                   scope.row.mood === 'calm' ? '平静' :
                   scope.row.mood === 'sad' ? '难过' :
                   scope.row.mood === 'angry' ? '愤怒' : '焦虑' }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column
            prop="isFavorite"
            label="收藏"
            width="80"
          >
            <template #default="scope">
              <el-icon v-if="scope.row.isFavorite" color="#e6a23c">
                <StarFilled />
              </el-icon>
            </template>
          </el-table-column>
          <el-table-column
            label="操作"
            width="200"
          >
            <template #default="scope">
              <el-button 
                type="text" 
                size="small" 
                @click="viewDiary(scope.row.id)"
              >
                查看
              </el-button>
              <el-button 
                type="text" 
                size="small" 
                @click="editDiary(scope.row.id)"
              >
                编辑
              </el-button>
              <el-button 
                type="text" 
                size="small" 
                text-color="#f56c6c"
                @click="deleteDiary(scope.row.id)"
              >
                删除
              </el-button>
            </template>
          </el-table-column>
        </el-table>
        
        <!-- 分页 -->
        <div class="pagination-container">
          <el-pagination
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
            :current-page="currentPage"
            :page-sizes="[5, 10, 20, 50]"
            :page-size="pageSize"
            layout="total, sizes, prev, pager, next, jumper"
            :total="filteredDiaries.length"
          ></el-pagination>
        </div>
      </div>
      
      <!-- 无日记时显示 -->
      <div v-else class="no-diaries">
        <div class="empty-state">
          <el-icon :size="60" color="#ccc">
            <Document />
          </el-icon>
          <p>暂无日记记录</p>
          <el-button 
            type="primary" 
            @click="goToAddDiary"
            style="margin-top: 10px;"
          >
            去写第一篇日记
          </el-button>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { StarFilled, Plus, Search, Document } from '@element-plus/icons-vue'
import { ElMessageBox,ElMessage } from 'element-plus'

const router = useRouter()

// 日记数据
const diaries = ref([
  {
    id: 1,
    title: '今天的天气真好',
    content: '今天阳光明媚，和朋友一起去公园散步，感觉非常惬意。这是一个美好的周末，希望这样的好天气能持续下去。我们在公园里看到了很多人在放风筝，孩子们的笑声此起彼伏，让人心情愉悦。',
    date: '2023-11-10',
    mood: 'happy',
    isFavorite: true
  },
  {
    id: 2,
    title: '学习Vue3的一天',
    content: '今天学习了Vue3的Composition API，感觉比Options API更加灵活。特别是setup语法糖，让代码变得更加简洁。下午尝试写了一个小例子，虽然遇到了一些问题，但最终还是解决了，很有成就感。',
    date: '2023-11-09',
    mood: 'calm',
    isFavorite: false
  },
  {
    id: 3,
    title: '尝试做了新菜式',
    content: '今天尝试做了红烧肉，虽然过程有点曲折，但结果还不错。家人都说好吃，下次可以再改进一下做法。菜谱是从网上找的，看来以后可以多尝试一些新菜式，丰富一下餐桌。',
    date: '2023-11-08',
    mood: 'happy',
    isFavorite: true
  },
  {
    id: 4,
    title: '工作遇到了难题',
    content: '今天工作中遇到了一个棘手的问题，花了好几个小时才解决。过程很煎熬，一度想要放弃，但最终还是坚持下来了。通过这个问题，也学到了不少新知识，算是有所收获吧。',
    date: '2023-11-07',
    mood: 'anxious',
    isFavorite: false
  },
  {
    id: 5,
    title: '看了一场精彩的电影',
    content: '晚上和朋友去看了最近很火的一部电影，剧情很精彩，演员演技也在线。看完之后心情久久不能平静，有很多感触。推荐大家有空可以去看看。',
    date: '2023-11-06',
    mood: 'happy',
    isFavorite: false
  }
])

// 筛选条件
const searchKeyword = ref('')
const moodFilter = ref('')
const onlyShowFavorites = ref(false)

// 分页相关
const currentPage = ref(1)
const pageSize = ref(5)

// 过滤后的日记列表
const filteredDiaries = computed(() => {
  return diaries.value.filter(diary => {
    // 搜索关键词过滤
    const matchesSearch = 
      !searchKeyword.value || 
      diary.title.includes(searchKeyword.value) || 
      diary.content.includes(searchKeyword.value)
    
    // 心情过滤
    const matchesMood = !moodFilter.value || diary.mood === moodFilter.value
    
    // 收藏过滤
    const matchesFavorite = !onlyShowFavorites.value || diary.isFavorite
    
    return matchesSearch && matchesMood && matchesFavorite
  })
})

// 格式化日期
const formatDate = (row, column, cellValue) => {
  const date = new Date(cellValue)
  return date.toLocaleDateString('zh-CN')
}

// 根据心情获取标签类型
const getMoodTagType = (mood) => {
  switch(mood) {
    case 'happy': return 'success'
    case 'calm': return 'info'
    case 'sad': return 'warning'
    case 'angry': return 'danger'
    case 'anxious': return 'primary'
    default: return 'default'
  }
}

// 筛选日记
const filterDiaries = () => {
  currentPage.value = 1 // 重置到第一页
}

// 重置筛选条件
const resetFilters = () => {
  searchKeyword.value = ''
  moodFilter.value = ''
  onlyShowFavorites.value = false
  currentPage.value = 1
}

// 分页事件处理
const handleSizeChange = (val) => {
  pageSize.value = val
}

const handleView = (id) => {
  const diary = diaries.value.find(d => d.id === id)
  if (!diary) {
    ElMessage.error('未找到该日记')  // 现在可以正常使用了
    return
  }
  router.push({ name: 'DiaryDetail', params: { id } })
}


const handleCurrentChange = (val) => {
  currentPage.value = val
}

// 导航方法
const goToAddDiary = () => {
  router.push('/add-diary')
}

const viewDiary = (id) => {
  // 实际项目中这里应该跳转到日记详情页
  ElMessage.info(`查看日记 #${id}，实际项目中会跳转到详情页`)
}

const editDiary = (id) => {
  // 实际项目中这里应该跳转到编辑页面
  ElMessage.info(`编辑日记 #${id}，实际项目中会跳转到编辑页`)
}

// 修改删除确认的方法
const handleDelete = (id) => {
  // 使用 ElMessageBox.confirm 替代 ElConfirm
  ElMessageBox.confirm(
    '确定要删除这篇日记吗？此操作不可恢复。',
    '删除确认',
    {
      confirmButtonText: '确认',
      cancelButtonText: '取消',
      type: 'warning',
    }
  )
  .then(() => {
    // 确认删除的逻辑
    const newDiaries = diaries.value.filter(diary => diary.id !== id)
    diaries.value = newDiaries
    localStorage.setItem('diaries', JSON.stringify(newDiaries))
    ElMessage.success('日记已成功删除')
  })
  .catch(() => {
    // 取消删除的逻辑
    ElMessage.info('已取消删除')
  })
}

// 初始化
onMounted(() => {
  // 可以在这里加载日记数据
})
</script>

<style scoped>
.diary-list-container {
  max-width: 1200px;
  margin: 0 auto;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.filter-bar {
  display: flex;
  align-items: center;
  margin-top: 15px;
}

.pagination-container {
  margin-top: 15px;
  text-align: right;
}

.no-diaries {
  padding: 50px 0;
  text-align: center;
}

.empty-state {
  display: inline-block;
  text-align: center;
}

.empty-state p {
  margin: 20px 0;
  color: #666;
}
</style>
