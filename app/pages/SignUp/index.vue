<template>
  <AccountForm
    title="创建您的账户"
    description="加入我们，开始分享您的故事"
    submit-label="注 册"
    switch-to="/LogIn"
    switch-label="已有账户？立即登录"
    @submit="handleSignUp"
  >
    <label for="username" class="grid gap-1.5">
      用户名
      <input id="username" v-model="username" name="username" type="text" autocomplete="username"
        placeholder="设置一个独特的用户名" class="paper-field">
    </label>
    <label for="password" class="grid gap-1.5">
      密码
      <input id="password" v-model="password" name="password" type="password" autocomplete="new-password"
        placeholder="设置您的密码" class="paper-field">
    </label>
    <label for="confirmPassword" class="grid gap-1.5">
      确认密码
      <input id="confirmPassword" v-model="confirmPassword" name="confirmPassword" type="password" autocomplete="new-password"
        placeholder="请再次输入密码" class="paper-field">
    </label>
  </AccountForm>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// 定义响应式数据
const username = ref('')
const password = ref('')
const confirmPassword = ref('')

// 注册处理函数
const handleSignUp = () => {
  if (!username.value || !password.value || !confirmPassword.value) {
    alert('所有字段均为必填项！')
    return
  }
  if (password.value !== confirmPassword.value) {
    alert('两次输入的密码不一致！')
    return
  }
  console.log('注册信息:', {
    username: username.value,
    password: password.value
  })
  // 在这里可以添加实际的注册逻辑，例如API请求
  alert(`账户 ${username.value} 创建成功! (此为前端模拟)`)
}

// 设置页面meta信息
useHead({
  title: '注册 - KIPPU BLOG',
  meta: [
    { name: 'description', content: '在KIPPU BLOG创建新账户，开始您的创作之旅。' }
  ]
})
</script>
