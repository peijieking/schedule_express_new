<template>
  <div class="reminders-container">
    <div class="card">
      <h2>提醒管理</h2>
      <form @submit.prevent="addReminder" class="reminder-form">
        <div class="form-group">
          <input
            v-model="newReminder.title"
            type="text"
            placeholder="提醒标题..."
            required
          />
        </div>
        <div class="form-group flex gap-2">
          <input
            v-model="newReminder.date"
            type="date"
            required
          />
          <input
            v-model="newReminder.time"
            type="time"
            required
          />
        </div>
        <div class="form-group">
          <select
            v-model="newReminder.repeat"
          >
            <option value="none">不重复</option>
            <option value="daily">每天</option>
            <option value="weekly">每周</option>
            <option value="monthly">每月</option>
            <option value="yearly">每年</option>
          </select>
        </div>
        <button type="submit" class="btn btn-primary w-full">
          添加提醒
        </button>
      </form>
    </div>

    <div class="grid grid-2">
      <div class="card">
        <h3 class="mb-4">即将到来的提醒</h3>
        <div class="reminders-list">
          <div
            v-for="reminder in upcomingReminders"
            :key="reminder.id"
            class="reminder-item"
            :class="{ 'active': isActive(reminder) }"
          >
            <div class="reminder-content">
              <h4>{{ reminder.title }}</h4>
              <div class="reminder-time">
                {{ formatDateTime(reminder.date, reminder.time) }}
                <span v-if="reminder.repeat !== 'none'" class="repeat-badge">
                  {{ getRepeatLabel(reminder.repeat) }}
                </span>
              </div>
            </div>
            <div class="reminder-actions">
              <button
                @click="toggleReminder(reminder)"
                class="btn btn-sm"
                :class="reminder.active ? 'btn-secondary' : 'btn-primary'"
              >
                {{ reminder.active ? '关闭' : '开启' }}
              </button>
              <button
                @click="deleteReminder(reminder.id)"
                class="btn btn-sm btn-danger ml-2"
              >
                删除
              </button>
            </div>
          </div>
          <div v-if="upcomingReminders.length === 0" class="empty-state">
            暂无即将到来的提醒
          </div>
        </div>
      </div>

      <div class="card">
        <h3 class="mb-4">所有提醒</h3>
        <div class="reminders-list">
          <div
            v-for="reminder in reminders"
            :key="reminder.id"
            class="reminder-item"
            :class="{ 'active': isActive(reminder) }"
          >
            <div class="reminder-content">
              <h4>{{ reminder.title }}</h4>
              <div class="reminder-time">
                {{ formatDateTime(reminder.date, reminder.time) }}
                <span v-if="reminder.repeat !== 'none'" class="repeat-badge">
                  {{ getRepeatLabel(reminder.repeat) }}
                </span>
              </div>
            </div>
            <div class="reminder-actions">
              <button
                @click="toggleReminder(reminder)"
                class="btn btn-sm"
                :class="reminder.active ? 'btn-secondary' : 'btn-primary'"
              >
                {{ reminder.active ? '关闭' : '开启' }}
              </button>
              <button
                @click="deleteReminder(reminder.id)"
                class="btn btn-sm btn-danger ml-2"
              >
                删除
              </button>
            </div>
          </div>
          <div v-if="reminders.length === 0" class="empty-state">
            暂无提醒
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'

interface Reminder {
  id: string
  title: string
  date: string
  time: string
  repeat: 'none' | 'daily' | 'weekly' | 'monthly' | 'yearly'
  active: boolean
  createdAt: Date
}

const reminders = ref<Reminder[]>([])
const newReminder = ref({
  title: '',
  date: '',
  time: '',
  repeat: 'none' as const,
  active: true,
  createdAt: new Date()
})

let reminderInterval: number | null = null

const loadReminders = () => {
  const savedReminders = localStorage.getItem('reminders')
  if (savedReminders) {
    reminders.value = JSON.parse(savedReminders)
  }
}

const saveReminders = () => {
  localStorage.setItem('reminders', JSON.stringify(reminders.value))
}

const addReminder = () => {
  if (newReminder.value.title.trim() && newReminder.value.date && newReminder.value.time) {
    const reminder: Reminder = {
      ...newReminder.value,
      id: Date.now().toString()
    }
    reminders.value.push(reminder)
    saveReminders()
    newReminder.value = {
      title: '',
      date: '',
      time: '',
      repeat: 'none',
      active: true,
      createdAt: new Date()
    }
  }
}

const deleteReminder = (id: string) => {
  reminders.value = reminders.value.filter(r => r.id !== id)
  saveReminders()
}

const toggleReminder = (reminder: Reminder) => {
  reminder.active = !reminder.active
  saveReminders()
}

const formatDateTime = (date: string, time: string) => {
  const dateTime = new Date(`${date}T${time}`)
  return dateTime.toLocaleString('zh-CN', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const getRepeatLabel = (repeat: string) => {
  const labels: Record<string, string> = {
    none: '不重复',
    daily: '每天',
    weekly: '每周',
    monthly: '每月',
    yearly: '每年'
  }
  return labels[repeat] || '不重复'
}

const isActive = (reminder: Reminder) => {
  return reminder.active
}

const upcomingReminders = computed(() => {
  const now = new Date()
  return reminders.value
    .filter(r => {
      const reminderTime = new Date(`${r.date}T${r.time}`)
      return r.active && reminderTime >= now
    })
    .sort((a, b) => {
      const timeA = new Date(`${a.date}T${a.time}`)
      const timeB = new Date(`${b.date}T${b.time}`)
      return timeA.getTime() - timeB.getTime()
    })
    .slice(0, 10)
})

const checkReminders = () => {
  const now = new Date()
  const nowStr = now.toISOString().slice(0, 16) // YYYY-MM-DDTHH:MM

  reminders.value.forEach(reminder => {
    if (!reminder.active) return

    const reminderTime = new Date(`${reminder.date}T${reminder.time}`)
    const reminderTimeStr = reminderTime.toISOString().slice(0, 16)

    if (reminderTimeStr === nowStr) {
      showNotification(reminder.title)
      updateRepeatReminder(reminder)
    }
  })
}

const showNotification = (title: string) => {
  if (Notification.permission === 'granted') {
    new Notification('提醒', { body: title })
  } else if (Notification.permission !== 'denied') {
    Notification.requestPermission().then(permission => {
      if (permission === 'granted') {
        new Notification('提醒', { body: title })
      }
    })
  }
}

const updateRepeatReminder = (reminder: Reminder) => {
  if (reminder.repeat === 'none') return

  const reminderTime = new Date(`${reminder.date}T${reminder.time}`)
  const now = new Date()

  switch (reminder.repeat) {
    case 'daily':
      reminderTime.setDate(reminderTime.getDate() + 1)
      break
    case 'weekly':
      reminderTime.setDate(reminderTime.getDate() + 7)
      break
    case 'monthly':
      reminderTime.setMonth(reminderTime.getMonth() + 1)
      break
    case 'yearly':
      reminderTime.setFullYear(reminderTime.getFullYear() + 1)
      break
  }

  reminder.date = reminderTime.toISOString().split('T')[0]
  reminder.time = reminderTime.toTimeString().slice(0, 5)
  saveReminders()
}

onMounted(() => {
  loadReminders()
  newReminder.value.date = new Date().toISOString().split('T')[0]
  newReminder.value.time = new Date().toTimeString().slice(0, 5)

  // Check reminders every minute
  reminderInterval = window.setInterval(checkReminders, 60000)

  // Request notification permission
  if (Notification.permission === 'default') {
    Notification.requestPermission()
  }
})

onUnmounted(() => {
  if (reminderInterval !== null) {
    clearInterval(reminderInterval)
  }
})
</script>

<style scoped>
.reminders-container {
  gap: 20px;
}

.reminder-form {
  gap: 12px;
}

.reminders-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.reminder-item {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 12px;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  background-color: #f7fafc;
  transition: all 0.2s ease;
}

.reminder-item:hover {
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.reminder-item.active {
  border-left: 4px solid #4299e1;
  background-color: #ebf8ff;
}

.reminder-content {
  flex: 1;
  margin-right: 12px;
}

.reminder-content h4 {
  font-size: 14px;
  font-weight: 600;
  color: #2d3748;
  margin: 0 0 4px 0;
}

.reminder-time {
  font-size: 13px;
  color: #718096;
  display: flex;
  gap: 8px;
  align-items: center;
  flex-wrap: wrap;
}

.repeat-badge {
  font-size: 12px;
  font-weight: 500;
  padding: 2px 6px;
  border-radius: 3px;
  background-color: #e2e8f0;
  color: #4a5568;
}

.reminder-actions {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.btn-sm {
  padding: 4px 8px;
  font-size: 12px;
}

.ml-2 {
  margin-left: 8px;
}

.empty-state {
  text-align: center;
  padding: 20px;
  color: #a0aec0;
  font-style: italic;
}
</style>