<template>
  <AccountForm
    title="欢迎回来"
    description="登录以继续您的旅程"
    submit-label="登 录"
    switch-to="/SignUp"
    switch-label="还没有账户？立即注册"
    @submit="handleLogin"
  >
    <label for="username" class="grid gap-1.5">
      用户名
      <input id="username" v-model="username" name="username" type="text" autocomplete="username"
        placeholder="请输入您的用户名" class="paper-field">
    </label>
    <label for="password" class="grid gap-1.5">
      密码
      <input id="password" v-model="password" name="password" type="password" autocomplete="current-password"
        placeholder="请输入您的密码" class="paper-field">
    </label>
  </AccountForm>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// 定义响应式数据
const username = ref('')
const password = ref('')

// 登录处理函数 (目前为占位符)
const handleLogin = () => {
  if (!username.value || !password.value) {
    alert('请输入用户名和密码！')
    return
  }
  console.log('登录信息:', {
    username: username.value,
    password: password.value
  })
  // 在这里可以添加实际的登录逻辑，例如API请求
  alert(`欢迎, ${username.value}! (此为前端模拟)`)
}

// 设置页面meta信息
useHead({
  title: '登录 - KIPPU BLOG',
  meta: [
    { name: 'description', content: '登录到KIPPU BLOG以撰写和管理您的文章。' }
  ]
})
</script>
