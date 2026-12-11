<script setup lang="ts">
const { nav: $nav } = useNav()
import { useAuth } from '~/composables/useAuth'

definePageMeta({ middleware: 'auth' })
useSeoMeta({ title: 'Профиль — WorkFlow' })

const { user, logout } = useAuth()

const editOpen = ref(false)
const formName = ref(user.name)
const formEmail = ref(user.email)
const density = ref('Комфортная')

const densityOptions = [
  { value: 'Комфортная', label: 'Комфортная' },
  { value: 'Компактная', label: 'Компактная' }
]

function openEdit() {
  formName.value = user.name
  formEmail.value = user.email
  editOpen.value = true
}

async function handleLogout() {
  logout()
  await $nav('/login')
}
</script>

<template>
  <div class="page container">
    <header class="page-head">
      <h1 class="page-title">Профиль</h1>
      <p class="page-subtitle">Ваши данные и настройки интерфейса</p>
    </header>

    <div class="profile-cards">
      <section class="card">
        <div class="profile-top">
          <AppAvatar :name="user.initials" :color="user.avatarColor" size="md" />
          <div class="profile-fields">
            <div class="field">
              <label class="field-label" for="name">Имя</label>
              <input id="name" :value="user.name" class="field-input" disabled />
            </div>
            <div class="field">
              <label class="field-label" for="email">Электронная почта</label>
              <input id="email" :value="user.email" class="field-input" disabled />
            </div>
            <p class="role-note">Роль: оператор</p>
            <AppButton variant="primary" size="md" class="save-btn" @click="openEdit">Сделать активным</AppButton>
          </div>
        </div>
      </section>

      <section class="card">
        <h2 class="card-title">Настройки интерфейса</h2>
        <div class="field field-narrow">
          <label class="field-label" for="density">Плотность списка</label>
          <select id="density" v-model="density" class="field-input">
            <option v-for="d in densityOptions" :key="d.value" :value="d.value">{{ d.label }}</option>
          </select>
        </div>
      </section>

      <AppButton variant="danger" size="md" class="logout-btn" @click="handleLogout">Выйти из аккаунта</AppButton>
    </div>

    <AppModal v-model:open="editOpen" title="Редактировать профиль">
      <div class="edit-form">
        <div class="field">
          <label class="field-label" for="edit-name">Имя</label>
          <input id="edit-name" v-model="formName" type="text" class="field-input" />
        </div>
        <div class="field">
          <label class="field-label" for="edit-email">Электронная почта</label>
          <input id="edit-email" v-model="formEmail" type="email" class="field-input" />
        </div>
      </div>
      <template #footer>
        <AppButton variant="ghost" size="md" @click="editOpen = false">Отмена</AppButton>
        <AppButton variant="primary" size="md" @click="editOpen = false">Сохранить</AppButton>
      </template>
    </AppModal>
  </div>
</template>

<style scoped>
.page-head { margin-bottom: var(--space-5); }
.page-title { font-size: 28px; color: var(--text-white); }
.page-subtitle { color: var(--text-secondary); font-size: 14px; margin-top: 2px; }
.profile-cards {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  max-width: 720px;
  align-items: flex-start;
}
.card {
  width: 100%;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: var(--space-5);
}
.profile-top {
  display: flex;
  gap: var(--space-4);
  align-items: flex-start;
}
.profile-fields {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}
.field { display: flex; flex-direction: column; gap: 5px; }
.field-narrow { max-width: 340px; }
.field-label { font-size: 12px; font-weight: 600; color: var(--text-secondary); }
.field-input {
  padding: 11px 12px;
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: 4px;
  color: var(--text-primary);
  font-size: 14px;
}
.field-input:disabled { color: var(--text-secondary); opacity: 0.9; }
.field-input:focus { border-color: var(--border-focus); outline: 1px solid var(--border-focus); }
.role-note { color: var(--text-secondary); font-size: 14px; }
.save-btn { align-self: flex-start; }
.card-title { font-size: 20px; font-weight: 600; color: var(--text-white); margin-bottom: var(--space-4); }
.logout-btn { align-self: flex-start; }
.edit-form { display: flex; flex-direction: column; gap: var(--space-4); }
</style>
