<template>
  <div class="notes-container">
    <div class="card">
      <h2>备忘录</h2>
      <form @submit.prevent="addNote" class="note-form">
        <div class="form-group">
          <input
            v-model="newNote.title"
            type="text"
            placeholder="备忘标题..."
            required
          />
        </div>
        <div class="form-group">
          <textarea
            v-model="newNote.content"
            placeholder="备忘内容..."
            rows="4"
            required
          ></textarea>
        </div>
        <div class="form-group">
          <select
            v-model="newNote.category"
          >
            <option value="work">工作</option>
            <option value="personal">个人</option>
            <option value="shopping">购物</option>
            <option value="study">学习</option>
            <option value="other">其他</option>
          </select>
        </div>
        <button type="submit" class="btn btn-primary w-full">
          添加备忘
        </button>
      </form>
    </div>

    <div class="grid grid-3">
      <div class="card">
        <h3 class="mb-4">所有备忘</h3>
        <div class="notes-list">
          <div
            v-for="note in notes"
            :key="note.id"
            class="note-item"
            :class="`category-${note.category}`"
            @click="selectNote(note)"
          >
            <h4>{{ note.title }}</h4>
            <p class="note-preview">{{ note.content.substring(0, 50) }}...</p>
            <div class="note-meta">
              <span class="category-badge">{{ getCategoryLabel(note.category) }}</span>
              <span class="note-date">{{ formatDate(note.createdAt) }}</span>
            </div>
          </div>
          <div v-if="notes.length === 0" class="empty-state">
            暂无备忘
          </div>
        </div>
      </div>

      <div class="card" v-if="selectedNote">
        <div class="note-detail-header">
          <h3>{{ selectedNote.title }}</h3>
          <div class="note-detail-actions">
            <button
              @click="editNote(selectedNote)"
              class="btn btn-sm btn-secondary mr-2"
            >
              编辑
            </button>
            <button
              @click="deleteNote(selectedNote.id)"
              class="btn btn-sm btn-danger"
            >
              删除
            </button>
          </div>
        </div>
        <div class="note-detail-content">
          <p>{{ selectedNote.content }}</p>
        </div>
        <div class="note-detail-meta">
          <span class="category-badge">{{ getCategoryLabel(selectedNote.category) }}</span>
          <span class="note-date">{{ formatDate(selectedNote.createdAt) }}</span>
          <span v-if="selectedNote.updatedAt" class="note-date">
            更新于: {{ formatDate(selectedNote.updatedAt) }}
          </span>
        </div>
      </div>

      <div class="card" v-if="editingNote">
        <h3>编辑备忘</h3>
        <form @submit.prevent="saveEdit" class="note-form">
          <div class="form-group">
            <input
              v-model="editingNote.title"
              type="text"
              required
            />
          </div>
          <div class="form-group">
            <textarea
              v-model="editingNote.content"
              rows="4"
              required
            ></textarea>
          </div>
          <div class="form-group">
            <select
              v-model="editingNote.category"
            >
              <option value="work">工作</option>
              <option value="personal">个人</option>
              <option value="shopping">购物</option>
              <option value="study">学习</option>
              <option value="other">其他</option>
            </select>
          </div>
          <div class="form-actions">
            <button type="submit" class="btn btn-primary mr-2">
              保存
            </button>
            <button
              @click="cancelEdit"
              class="btn btn-secondary"
            >
              取消
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

interface Note {
  id: string
  title: string
  content: string
  category: 'work' | 'personal' | 'shopping' | 'study' | 'other'
  createdAt: Date
  updatedAt?: Date
}

const notes = ref<Note[]>([])
const newNote = ref({
  title: '',
  content: '',
  category: 'work' as const,
  createdAt: new Date()
})
const selectedNote = ref<Note | null>(null)
const editingNote = ref<Note | null>(null)

const loadNotes = () => {
  const savedNotes = localStorage.getItem('notes')
  if (savedNotes) {
    notes.value = JSON.parse(savedNotes)
  }
}

const saveNotes = () => {
  localStorage.setItem('notes', JSON.stringify(notes.value))
}

const addNote = () => {
  if (newNote.value.title.trim() && newNote.value.content.trim()) {
    const note: Note = {
      ...newNote.value,
      id: Date.now().toString()
    }
    notes.value.push(note)
    saveNotes()
    newNote.value = {
      title: '',
      content: '',
      category: 'work',
      createdAt: new Date()
    }
  }
}

const selectNote = (note: Note) => {
  selectedNote.value = note
  editingNote.value = null
}

const editNote = (note: Note) => {
  editingNote.value = { ...note }
  selectedNote.value = null
}

const saveEdit = () => {
  if (editingNote.value) {
    const index = notes.value.findIndex(n => n.id === editingNote.value!.id)
    if (index !== -1) {
      editingNote.value.updatedAt = new Date()
      notes.value[index] = editingNote.value
      saveNotes()
      editingNote.value = null
    }
  }
}

const cancelEdit = () => {
  editingNote.value = null
}

const deleteNote = (id: string) => {
  notes.value = notes.value.filter(n => n.id !== id)
  saveNotes()
  selectedNote.value = null
  editingNote.value = null
}

const formatDate = (date: Date) => {
  return new Date(date).toLocaleString('zh-CN', { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const getCategoryLabel = (category: string) => {
  const labels: Record<string, string> = {
    work: '工作',
    personal: '个人',
    shopping: '购物',
    study: '学习',
    other: '其他'
  }
  return labels[category] || '其他'
}

onMounted(() => {
  loadNotes()
})
</script>

<style scoped>
.notes-container {
  gap: 20px;
}

.note-form {
  gap: 12px;
}

.notes-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.note-item {
  padding: 12px;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  background-color: #f7fafc;
  cursor: pointer;
  transition: all 0.2s ease;
}

.note-item:hover {
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  transform: translateY(-1px);
}

.note-item.category-work {
  border-left: 4px solid #4299e1;
}

.note-item.category-personal {
  border-left: 4px solid #48bb78;
}

.note-item.category-shopping {
  border-left: 4px solid #ed8936;
}

.note-item.category-study {
  border-left: 4px solid #9f7aea;
}

.note-item.category-other {
  border-left: 4px solid #e2e8f0;
}

.note-item h4 {
  font-size: 14px;
  font-weight: 600;
  color: #2d3748;
  margin: 0 0 4px 0;
}

.note-preview {
  font-size: 13px;
  color: #718096;
  margin: 0 0 6px 0;
  line-height: 1.4;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.note-meta {
  display: flex;
  gap: 8px;
  align-items: center;
  flex-wrap: wrap;
}

.category-badge {
  font-size: 12px;
  font-weight: 500;
  padding: 2px 6px;
  border-radius: 3px;
  color: white;
}

.category-badge.work {
  background-color: #4299e1;
}

.category-badge.personal {
  background-color: #48bb78;
}

.category-badge.shopping {
  background-color: #ed8936;
}

.category-badge.study {
  background-color: #9f7aea;
}

.category-badge.other {
  background-color: #a0aec0;
}

.note-date {
  font-size: 12px;
  color: #a0aec0;
}

.note-detail-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  padding-bottom: 8px;
  border-bottom: 1px solid #e2e8f0;
}

.note-detail-header h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  color: #2d3748;
}

.note-detail-content {
  margin-bottom: 16px;
  padding: 12px;
  background-color: #f7fafc;
  border-radius: 6px;
}

.note-detail-content p {
  font-size: 14px;
  line-height: 1.6;
  color: #4a5568;
  margin: 0;
}

.note-detail-meta {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  padding-top: 12px;
  border-top: 1px solid #e2e8f0;
}

.form-actions {
  display: flex;
  gap: 8px;
}

.mr-2 {
  margin-right: 8px;
}

.empty-state {
  text-align: center;
  padding: 20px;
  color: #a0aec0;
  font-style: italic;
}
</style>