<script setup lang="ts">
import type { TicketRequest } from '~/utils/types'

const props = defineProps<{ comments: TicketRequest['comments'] }>()
const emit = defineEmits<{ (e: 'add', text: string): Promise<void> | void }>()

const newComment = ref('')
const submitting = ref(false)

async function addComment() {
  const text = newComment.value.trim()
  if (!text || submitting.value) return
  submitting.value = true
  try {
    await emit('add', text)
    newComment.value = ''
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div class="comments">
    <form class="comment-form" @submit.prevent="addComment">
      <label class="field-label" for="new-comment">Ваш комментарий</label>
      <textarea id="new-comment" v-model="newComment" rows="2" class="comment-input"
        placeholder="Напишите сообщение…" @keydown.ctrl.enter="addComment"></textarea>
<div class="comment-actions">
        <AppButton type="submit" size="md" :disabled="!newComment.trim() || submitting">
          {{ submitting ? 'Отправка…' : 'Отправить комментарий' }}
        </AppButton>
      </div>
    </form>

    <div v-if="comments.length" class="comment-list">
      <div v-for="c in comments" :key="c.id" class="comment">
        <div class="comment-head">
          <span class="comment-author">{{ c.author }}</span>
          <span class="comment-time">{{ c.time }}</span>
        </div>
        <p class="comment-text">{{ c.text }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.comments {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}
.comment-form {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  margin-bottom: var(--space-3);
}
.field-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-secondary);
}
.comment-input {
  padding: var(--space-3);
  background: var(--surface);
  border: 1px solid var(--border-strong);
border-radius: 4px;
  color: var(--text-primary);
  font-size: 14px;
  resize: vertical;
  min-height: 60px;
}
.comment-input::placeholder { color: var(--text-muted); }
.comment-input:focus { border-color: var(--border-focus); outline: 1px solid var(--border-focus); }
.comment-actions { display: flex; justify-content: flex-start; }
.comment-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}
.comment {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.comment-head {
  display: flex;
  align-items: baseline;
  gap: var(--space-3);
}
.comment-author {
  font-weight: 600;
  font-size: 12px;
  color: var(--text-secondary);
}
.comment-time {
  font-size: 12px;
  color: var(--text-muted);
}
.comment-text {
  font-size: 14px;
  color: var(--text-primary);
  line-height: 1.5;
}
</style>
