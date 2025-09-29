<template>
  <div class="about-container">
    <el-card>
      <div slot="header">
        <h2>关于日记本</h2>
      </div>
      
      <div class="about-content">
        <el-row :gutter="30">
          <el-col :span="14">
            <h3>应用介绍</h3>
            <p>这是一个基于 Vue3 + Element Plus 开发的日记本应用，帮助你记录生活中的美好瞬间和重要事件。</p>
            
            <h3 style="margin-top: 20px;">功能特点</h3>
            <el-list>
              <el-list-item>✓ 记录日记内容，包括标题、日期、心情和详细内容</el-list-item>
              <el-list-item>✓ 标记重要日记为收藏</el-list-item>
              <el-list-item>✓ 按日期、心情等筛选日记</el-list-item>
              <el-list-item>✓ 搜索日记内容</el-list-item>
              <el-list-item>✓ 查看日记统计数据</el-list-item>
            </el-list>
            
            <h3 style="margin-top: 20px;">技术栈</h3>
            <el-tag type="primary" style="margin-right: 10px; margin-bottom: 10px;">Vue 3</el-tag>
            <el-tag type="success" style="margin-right: 10px; margin-bottom: 10px;">Vite</el-tag>
            <el-tag type="info" style="margin-right: 10px; margin-bottom: 10px;">Element Plus</el-tag>
            <el-tag type="warning" style="margin-right: 10px; margin-bottom: 10px;">Vue Router</el-tag>
          </el-col>
          
          <el-col :span="10">
            <el-card class="feature-card">
              <div slot="header">使用帮助</div>
              <el-collapse>
                <el-collapse-item title="如何添加新日记？">
                  <div>点击导航栏的"添加日记"按钮，或首页的"写一篇日记"按钮，填写日记内容后点击"保存日记"即可。</div>
                </el-collapse-item>
                <el-collapse-item title="如何查找以前的日记？">
                  <div>在日记列表页面，可以通过搜索框搜索标题或内容，也可以按心情筛选，还可以选择只看收藏的日记。</div>
                </el-collapse-item>
                <el-collapse-item title="日记数据保存在哪里？">
                  <div>当前版本的日记数据保存在浏览器本地，清除浏览器数据可能会导致日记丢失。未来版本将支持云同步功能。</div>
                </el-collapse-item>
                <el-collapse-item title="如何修改或删除日记？">
                  <div>在日记列表中，找到需要操作的日记，点击对应的"编辑"或"删除"按钮即可进行相应操作。</div>
                </el-collapse-item>
              </el-collapse>
            </el-card>
            
            <el-card class="update-log" style="margin-top: 20px;">
              <div slot="header">更新日志</div>
              <el-timeline>
                <el-timeline-item timestamp="2023-11-10">
                  <el-card>
                    <h4>版本 1.0.0</h4>
                    <p>初始版本发布，包含日记的添加、查看、编辑、删除等基本功能</p>
                  </el-card>
                </el-timeline-item>
              </el-timeline>
            </el-card>
          </el-col>
        </el-row>
      </div>
    </el-card>
  </div>
</template>

<script setup>
// 关于页面的逻辑可以在这里添加
</script>

<style scoped>
.about-container {
  max-width: 1200px;
  margin: 0 auto;
}

.about-content {
  margin-top: 20px;
  line-height: 1.8;
}

.about-content p {
  margin: 10px 0;
}

.feature-card {
  height: 100%;
}

.update-log {
  height: 100%;
}
</style>
