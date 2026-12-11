<script setup lang="ts">
import { useAuth } from '~/composables/useAuth'

definePageMeta({ layout: 'public' })
useSeoMeta({ title: 'Вход — WorkFlow' })

const { login } = useAuth()
const email = ref('')
const password = ref('')
const error = ref('')

async function submit() {
  error.value = ''
  if (!email.value.trim() || !password.value.trim()) {
    error.value = 'Заполните почту и пароль'
    return
  }
login()
  const router = useRouter()
  await router.push('/dashboard')
}
</script>

<template>
  <div class="login-page">
    <form class="login-card" @submit.prevent="submit">
      <h1 class="login-title">С возвращением</h1>
      <p class="login-subtitle">Войдите для работы с заявками</p>

      <div class="field">
        <label class="field-label" for="email">Электронная почта</label>
        <input id="email" v-model="email" type="email" class="field-input" placeholder="0000@mail.demo" autocomplete="email" />
      </div>

      <div class="field">
        <label class="field-label" for="password">Пароль</label>
        <input id="password" v-model="password" type="password" class="field-input" placeholder="••••••••••" autocomplete="current-password" />
      </div>

      <p v-if="error" class="login-error" role="alert">{{ error }}</p>

      <AppButton type="submit" variant="primary" size="md" block>Войти</AppButton>

      <p class="login-hint">Нет аккаунта? <a href="#" class="link">Зарегистрироваться</a></p>
    </form>
  </div>
</template>

<style scoped>
.login-page {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-5);
}
.login-card {
  width: 100%;
  max-width: 420px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: var(--space-6);
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}
.login-title { font-size: 28px; color: var(--text-white); }
.login-subtitle { color: var(--text-secondary); font-size: 14px; }
.field { display: flex; flex-direction: column; gap: 5px; }
.field-label { font-size: 12px; font-weight: 600; color: var(--text-secondary); }
.field-input {
  padding: 11px 12px;
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: 4px;
  color: var(--text-primary);
  font-size: 14px;
}
.field-input::placeholder { color: var(--text-muted); }
.field-input:focus { border-color: var(--border-focus); outline: 1px solid var(--border-focus); }
.login-error { color: var(--danger); font-size: 13px; }
.login-hint { font-size: 12px; color: var(--text-secondary); text-align: center; }
.link { color: var(--accent-blue); }
</style>
