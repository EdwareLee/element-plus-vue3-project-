<template>
  <div class="add-diary-container">
    <el-card>
      <div slot="header">
        <h2>添加新日记</h2>
      </div>
      
      <el-form 
        ref="diaryFormRef" 
        :model="diaryForm" 
        :rules="diaryRules"
        label-width="80px"
        class="diary-form"
      >
        <el-form-item label="标题" prop="title">
          <el-input 
            v-model="diaryForm.title" 
            placeholder="请输入日记标题" 
            maxlength="100"
            show-word-limit
          ></el-input>
        </el-form-item>
        
        <el-form-item label="日期">
          <el-date-picker
            v-model="diaryForm.date"
            type="date"
            placeholder="选择日期"
            value-format="YYYY-MM-DD"
          ></el-date-picker>
        </el-form-item>
        
        <el-form-item label="心情">
          <el-select 
            v-model="diaryForm.mood" 
            placeholder="选择今天的心情"
          >
            <el-option label="开心" value="happy"></el-option>
            <el-option label="平静" value="calm"></el-option>
            <el-option label="难过" value="sad"></el-option>
            <el-option label="愤怒" value="angry"></el-option>
            <el-option label="焦虑" value="anxious"></el-option>
          </el-select>
        </el-form-item>
        
        <el-form-item label="内容" prop="content">
          <el-input
            v-model="diaryForm.content"
            type="textarea"
            placeholder="请输入日记内容..."
            :rows="10"
            maxlength="2000"
            show-word-limit
          ></el-input>
        </el-form-item>
        
        <el-form-item>
          <el-checkbox v-model="diaryForm.isFavorite">
            <el-icon :size="16" color="#e6a23c">
              <Star />
            </el-icon>
            设为收藏
          </el-checkbox>
        </el-form-item>
        
        <el-form-item>
          <el-button type="primary" @click="submitForm">保存日记</el-button>
          <el-button @click="resetForm">重置</el-button>
          <el-button type="danger" @click="cancel">取消</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { Star } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

const router = useRouter()
const diaryFormRef = ref(null)

// 获取当前日期作为默认值
const today = new Date().toISOString().split('T')[0]

// 表单数据
const diaryForm = reactive({
  title: '',
  date: today,
  mood: '',
  content: '',
  isFavorite: false
})

// 表单验证规则
const diaryRules = reactive({
  title: [
    { required: true, message: '请输入日记标题', trigger: 'blur' },
    { min: 2, max: 100, message: '标题长度在 2 到 100 个字符', trigger: 'blur' }
  ],
  content: [
    { required: true, message: '请输入日记内容', trigger: 'blur' },
    { min: 5, message: '内容至少 5 个字符', trigger: 'blur' }
  ]
})

// 提交表单
const submitForm = async () => {
  try {
    // 表单验证
    await diaryFormRef.value.validate()
    
    // 这里应该调用API保存日记
    // 模拟保存成功
    console.log('保存日记:', diaryForm)
    
    // 显示成功消息
    ElMessage.success('日记保存成功！')
    
    // 跳转到日记列表
    router.push('/diary-list')
  } catch (error) {
    console.log('表单验证失败:', error)
    return false
  }
}

// 重置表单
const resetForm = () => {
  diaryFormRef.value.resetFields()
  // 重置日期为今天
  diaryForm.date = today
}

// 取消
const cancel = () => {
  router.back()
}
</script>

<style scoped>
.add-diary-container {
  max-width: 800px;
  margin: 0 auto;
}

.diary-form {
  margin-top: 20px;
}

.el-form-item {
  margin-bottom: 20px;
}

.el-form-item__content {
  display: flex;
  flex-wrap: wrap;
}

.el-button + .el-button {
  margin-left: 10px;
}
</style>
