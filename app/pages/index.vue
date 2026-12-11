<script setup lang="ts">
const { nav: $nav } = useNav()
import heroArt from '~/assets/hero-octagon.png'

definePageMeta({ layout: 'public' })
useSeoMeta({
  title: 'WorkFlow — поддержка, в которой ничего не теряется',
  description: 'Управляйте заявками, назначайте исполнителей и держите сроки под контролем'
})
</script>

<template>
  <div class="home">
    <section class="hero container">
      <div class="hero-inner">
        <div class="hero-text">
          <div class="hero-eyebrow">ЗАЯВКИ · КОМАНДА · РЕЗУЛЬТАТ</div>
          <h1 class="hero-title">Поддержка, в которой<br />ничего не теряется</h1>
          <p class="hero-subtitle">
            От первого обращения до решения — управляйте заявками, назначайте исполнителей и держите сроки под контролем.
          </p>
          <div class="hero-actions">
            <AppButton variant="primary" size="md" @click="$nav('/login')">Начать работу</AppButton>
          </div>
        </div>
        <div class="hero-visual" aria-hidden="true">
          <img :src="heroArt" alt="" class="hero-art" width="460" height="460" />
        </div>
      </div>
    </section>

    <section class="steps container">
      <div class="step-card"><span class="step-num">01</span> Создайте заявку</div>
      <div class="step-card"><span class="step-num">02</span> Назначьте исполнителя</div>
      <div class="step-card"><span class="step-num">03</span> Подтвердите решение</div>
    </section>

    <section class="features container">
      <h2 class="features-title">Одна система для всей команды</h2>
      <div class="features-grid">
        <div class="feature-card">
          <h3 class="feature-title">Все обращения рядом</h3>
          <p class="feature-text">Статусы, приоритеты и история общения.</p>
        </div>
        <div class="feature-card">
          <h3 class="feature-title">Понятная ответственность</h3>
          <p class="feature-text">У каждой заявки есть исполнитель.</p>
        </div>
        <div class="feature-card">
          <h3 class="feature-title">Контроль сроков</h3>
          <p class="feature-text">Сроки реакции и решения всегда видны.</p>
        </div>
      </div>
    </section>

    <footer class="home-footer container">
      <span>WorkFlow © 2026</span>
      <span>Помощь · FAQ</span>
    </footer>
  </div>
</template>

<style scoped>
.home {
  display: flex;
  flex-direction: column;
  flex: 1;
  /* фон: radial-градиент из макета */
  background:
    radial-gradient(circle at 54% 50%, #201d47 0%, #17153a 100%);
}
.hero {
  padding-top: var(--space-7);
  padding-bottom: var(--space-6);
}
.hero-inner {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-6);
  align-items: center;
}
.hero-eyebrow {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.12em;
  color: #c8c3de;
  margin-bottom: var(--space-4);
}
.hero-title {
  font-size: clamp(34px, 6vw, 52px);
  font-weight: 700;
  color: #ffffff;
  line-height: 1.08;
  margin-bottom: var(--space-4);
}
.hero-subtitle {
  font-size: 16px;
  color: #c8c3de;
  max-width: 500px;
  line-height: 1.6;
  margin-bottom: var(--space-6);
}
.hero-visual {
  display: none;
  justify-content: center;
  align-items: center;
}
.hero-art {
  width: min(100%, 460px);
  height: auto;
  max-width: 460px;
}
.steps {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-3);
  padding-bottom: var(--space-6);
}
.step-card {
  background: #23204d;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: var(--space-4) var(--space-5);
  font-size: 16px;
  font-weight: 600;
  color: var(--text-white);
}
.step-num {
  margin-right: 8px;
  color: #8e8ba4;
}
.features {
  padding-bottom: var(--space-7);
}
.features-title {
  font-size: 28px;
  color: var(--text-white);
  margin-bottom: var(--space-5);
}
.features-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-3);
}
.feature-card {
  background: #23204d;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: var(--space-5);
}
.feature-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-white);
  margin-bottom: 4px;
}
.feature-text {
  font-size: 14px;
  color: #c8c3de;
}
.home-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: var(--space-4);
  padding-bottom: var(--space-4);
  border-top: 1px solid var(--border);
  background: #1b1a2e;
  color: var(--text-secondary);
  font-size: 12px;
}

@media (min-width: 768px) {
  .hero-inner { grid-template-columns: 1.2fr 0.8fr; }
  .hero-visual { display: flex; }
  .steps { grid-template-columns: repeat(3, 1fr); }
  .features-grid { grid-template-columns: repeat(3, 1fr); }
}
</style>