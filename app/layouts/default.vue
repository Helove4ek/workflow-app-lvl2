<script setup lang="ts">
const { nav: $nav } = useNav()
import { useAuth } from '~/composables/useAuth'

const route = useRoute()
const { isAuthenticated, user, logout } = useAuth()

const mobileOpen = ref(false)

const navItems = [
  { to: '/dashboard', label: 'Обзор' },
  { to: '/requests', label: 'Заявки' }
]

function closeMobile() {
  mobileOpen.value = false
}

async function handleLogout() {
  logout()
  closeMobile()
  await $nav('/login')
}

function onKeydown(e: KeyboardEvent, index: number) {
  if (!mobileOpen.value) return
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault()
    const total = navItems.length
    const dir = e.key === 'ArrowDown' ? 1 : -1
    const next = (index + dir + total) % total
    document.querySelector<HTMLElement>(`[data-nav-index="${next}"]`)?.focus()
  }
}
</script>

<template>
  <div class="layout">
    <a href="#main" class="skip-link">Перейти к содержимому</a>

    <header class="app-header">
      <div class="header-inner container">
        <AppLogo />

        <!-- Навигация desktop -->
        <nav v-if="isAuthenticated" class="header-nav" aria-label="Основная навигация">
          <AppNavLink v-for="item in navItems" :key="item.to" :to="item.to" :label="item.label" />
        </nav>

        <div class="header-right">
          <template v-if="isAuthenticated">
            <button class="header-burger" type="button" aria-label="Открыть меню"
              :aria-expanded="mobileOpen" aria-controls="mobile-nav" @click="mobileOpen = !mobileOpen">
              <span class="burger-line"></span>
              <span class="burger-line"></span>
              <span class="burger-line"></span>
            </button>
            <button class="bell" type="button" aria-label="Уведомления">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.7 21a2 2 0 0 1-3.4 0" />
              </svg>
            </button>
            <NuxtLink to="/profile" class="user-chip" aria-label="Профиль">
              <AppAvatar :name="user.initials" :color="user.avatarColor" size="sm" />
              <span class="user-role">{{ user.role }}</span>
            </NuxtLink>
          </template>
          <AppButton v-else variant="secondary" size="sm" @click="$nav('/login')">Войти</AppButton>
        </div>
      </div>
    </header>

    <!-- Мобильное меню -->
    <Transition name="nav">
      <nav v-if="mobileOpen" id="mobile-nav" class="mobile-nav" aria-label="Основная навигация">
        <AppNavLink
          v-for="(item, i) in navItems"
          :key="item.to"
          :to="item.to"
          :label="item.label"
          :data-nav-index="i"
          @navigate="closeMobile"
          @keydown="onKeydown($event, i)"
        />
        <div class="mobile-user">
          <AppAvatar :name="user.initials" :color="user.avatarColor" size="sm" />
          <div class="mobile-user-info">
            <div class="mobile-user-name">{{ user.name }}</div>
            <div class="mobile-user-role">{{ user.role }}</div>
          </div>
        </div>
        <AppButton variant="ghost" size="sm" class="mobile-logout" @click="handleLogout">Выйти</AppButton>
      </nav>
    </Transition>

    <main id="main" class="app-main">
      <slot />
    </main>
  </div>
</template>

<style scoped>
.layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
.app-header {
  position: sticky;
  top: 0;
  z-index: 50;
  height: var(--header-h);
  background: var(--bg);
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
}
.header-inner {
  display: flex;
  align-items: center;
  gap: var(--space-5);
  width: 100%;
}
.header-nav {
  display: none;
  align-items: center;
  gap: 4px;
}
.header-right {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: var(--space-3);
}
.header-burger {
  display: inline-flex;
  flex-direction: column;
  gap: 4px;
  padding: 8px;
  border: none;
  background: transparent;
  border-radius: var(--radius-sm);
  color: var(--text-secondary);
}
.header-burger:hover { background: rgba(255,255,255,0.06); }
.burger-line {
  width: 20px;
  height: 2px;
  background: currentColor;
  border-radius: 2px;
}
.bell {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border: none;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--text-secondary);
}
.bell:hover { background: rgba(255,255,255,0.06); color: var(--text-white); }
.user-chip {
  display: none;
  align-items: center;
  gap: 8px;
}
.user-role {
  font-size: 12px;
  font-weight: 500;
  color: var(--text-secondary);
}

/* мобильное меню */
.mobile-nav {
  position: fixed;
  top: var(--header-h);
  left: 0;
  right: 0;
  z-index: 45;
  background: var(--surface);
  border-bottom: 1px solid var(--border);
  padding: var(--space-3) var(--space-4);
  display: flex;
  flex-direction: column;
  gap: 4px;
  box-shadow: var(--shadow-md);
}
.mobile-user {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  margin-top: var(--space-3);
  padding: var(--space-3);
  border-top: 1px solid var(--border);
}
.mobile-user-name { font-weight: 600; font-size: 14px; }
.mobile-user-role { font-size: 12px; color: var(--text-muted); }
.mobile-logout { margin-top: var(--space-2); align-self: flex-start; }

.app-main {
  flex: 1;
  min-width: 0;
}

.nav-enter-active, .nav-leave-active { transition: opacity 0.18s ease, transform 0.18s ease; }
.nav-enter-from, .nav-leave-to { opacity: 0; transform: translateY(-8px); }

@media (min-width: 768px) {
  .header-nav { display: flex; }
  .header-burger { display: none; }
  .user-chip { display: flex; }
}
</style>