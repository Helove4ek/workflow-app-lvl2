<script setup lang="ts">
definePageMeta({ middleware: 'auth' })
useSeoMeta({ title: 'Состояния элементов — WorkFlow' })
</script>

<template>
  <div class="page container">
    <header class="page-head">
      <h1 class="page-title">Состояния элементов интерфейса</h1>
      <p class="page-subtitle">Default, hover, focus, disabled</p>
    </header>

    <!-- Кнопки -->
    <section class="block">
      <h2 class="block-title">Кнопки · primary</h2>
      <div class="row">
        <AppButton variant="primary" size="md">Сохранить</AppButton>
        <AppButton variant="primary" size="md" class="hover">Сохранить</AppButton>
        <AppButton variant="primary" size="md" class="focus">Сохранить</AppButton>
        <AppButton variant="primary" size="md" disabled>Сохранить</AppButton>
      </div>
    </section>

    <section class="block">
      <h2 class="block-title">Кнопки · secondary</h2>
      <div class="row">
        <AppButton variant="secondary" size="md">Сохранить</AppButton>
        <AppButton variant="secondary" size="md" class="hover">Сохранить</AppButton>
        <AppButton variant="secondary" size="md" disabled>Сохранить</AppButton>
      </div>
    </section>

    <section class="block">
      <h2 class="block-title">Кнопки · ghost</h2>
      <div class="row">
        <AppButton variant="ghost" size="md">Сохранить</AppButton>
        <AppButton variant="ghost" size="md" class="hover">Сохранить</AppButton>
        <AppButton variant="ghost" size="md" disabled>Сохранить</AppButton>
      </div>
    </section>

    <!-- Поля ввода -->
    <section class="block">
      <h2 class="block-title">Поля ввода</h2>
      <div class="field-col">
        <div class="field-wrap">
          <label class="f-label">Поле · default</label>
          <input class="f-input default" value="0000@mail.demo" readonly />
        </div>
        <div class="field-wrap">
          <label class="f-label">Поле · hover</label>
          <input class="f-input hover" value="0000@mail.demo" readonly />
        </div>
        <div class="field-wrap">
          <label class="f-label">Поле · focus</label>
          <input class="f-input focus" value="0000@mail.demo" readonly />
        </div>
        <div class="field-wrap">
          <label class="f-label">Поле · disabled</label>
          <input class="f-input disabled" value="0000@mail.demo" disabled />
        </div>
        <div class="field-wrap">
          <label class="f-label">Поле · ошибка</label>
          <input class="f-input error" value="wrong-address" />
          <span class="f-error">Введите корректный адрес электронной почты.</span>
        </div>
      </div>
    </section>

    <!-- Ссылки -->
    <section class="block">
      <h2 class="block-title">Ссылки</h2>
      <div class="row">
        <a href="#" class="lnk">Заявки</a>
        <a href="#" class="lnk hover">Заявки</a>
        <a href="#" class="lnk focus">Заявки</a>
        <a href="#" class="lnk disabled" aria-disabled="true">Заявки</a>
      </div>
    </section>

    <!-- Иконки -->
    <section class="block">
      <h2 class="block-title">Иконки</h2>
      <div class="row">
        <span class="ic default">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2 2 12l10 10 10-10L12 2Z"/></svg>
        </span>
        <span class="ic hover">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2 2 12l10 10 10-10L12 2Z"/></svg>
        </span>
        <span class="ic focus">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2 2 12l10 10 10-10L12 2Z"/></svg>
        </span>
        <span class="ic disabled">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2 2 12l10 10 10-10L12 2Z"/></svg>
        </span>
      </div>
    </section>
  </div>
</template>

<style scoped>
.page-head { margin-bottom: var(--space-5); }
.page-title { font-size: 28px; color: var(--text-white); }
.page-subtitle { color: var(--text-secondary); font-size: 14px; margin-top: 2px; }
.block { margin-bottom: var(--space-6); }
.block-title { font-size: 18px; color: var(--text-white); margin-bottom: var(--space-3); }
.row { display: flex; align-items: center; gap: var(--space-4); flex-wrap: wrap; }
.hover:hover { filter: brightness(1.12); }
.focus { box-shadow: 0 0 0 2px #635bff; outline: 2px solid #635bff; outline-offset: 2px; }

.field-col { display: flex; flex-direction: column; gap: var(--space-4); max-width: 420px; }
.field-wrap { display: flex; flex-direction: column; gap: 5px; }
.f-label { font-size: 12px; font-weight: 600; color: var(--text-secondary); }
.f-input {
  padding: 11px 12px; background: var(--surface);
  border: 1px solid #413e74; border-radius: 4px; color: var(--text-primary); font-size: 14px;
}
.f-input.hover { border-color: #7066b2; }
.f-input.focus { border-color: #635bff; outline: 1px solid #635bff; }
.f-input.disabled { border-color: #383661; color: #8e88a8; }
.f-input.error { border-color: #ff80a3; }
.f-error { font-size: 12px; color: #ff80a3; }

.lnk { color: #8f85ff; font-size: 14px; }
.lnk.hover { color: #bbb6ff; }
.lnk.disabled { color: #4b4670; pointer-events: none; }

.ic { display: inline-flex; padding: 8px; border-radius: 6px; }
.ic.default { color: #b9b3d4; background: #24214d; }
.ic.hover { color: #e8e7ec; background: #302b69; }
</style>