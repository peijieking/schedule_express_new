<template>
  <div class="calendar-container">
    <div class="card">
      <div class="calendar-header">
        <button @click="prevMonth" class="btn btn-secondary">←</button>
        <h2>{{ currentMonthYear }}</h2>
        <button @click="nextMonth" class="btn btn-secondary">→</button>
      </div>

      <div class="calendar-grid">
        <div class="day-header" v-for="day in weekDays" :key="day">
          {{ day }}
        </div>

        <div
          v-for="(day, index) in calendarDays"
          :key="index"
          class="day-cell"
          :class="{
            'empty': !day,
            'today': day && isToday(day),
            'selected': day && isSelected(day)
          }"
          @click="selectDay(day)"
        >
          <span v-if="day" class="day-number">{{ day.date.getDate() }}</span>
          <div v-if="day" class="day-events">
            <div
              v-for="event in getEventsForDay(day.date)"
              :key="event.id"
              class="event-badge"
              :class="`event-${event.type}`"
              title="{{ event.title }}"
            >
              {{ event.title.substring(0, 2) }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="card" v-if="selectedDay">
      <h3>{{ selectedDay.date.toLocaleDateString('zh-CN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) }}</h3>
      <form @submit.prevent="addEvent" class="event-form">
        <div class="form-group">
          <input
            v-model="newEvent.title"
            type="text"
            placeholder="添加事件..."
            required
          />
        </div>
        <div class="form-group flex gap-2">
          <input
            v-model="newEvent.time"
            type="time"
            required
          />
          <select
            v-model="newEvent.type"
            class="flex-1"
          >
            <option value="meeting">会议</option>
            <option value="task">任务</option>
            <option value="reminder">提醒</option>
            <option value="other">其他</option>
          </select>
        </div>
        <button type="submit" class="btn btn-primary w-full">
          添加事件
        </button>
      </form>

      <div class="events-list">
        <div
          v-for="event in getEventsForDay(selectedDay.date)"
          :key="event.id"
          class="event-item"
          :class="`event-${event.type}`"
        >
          <div class="event-time">{{ event.time }}</div>
          <div class="event-content">
            <h4>{{ event.title }}</h4>
            <p v-if="event.description" class="event-description">{{ event.description }}</p>
          </div>
          <button
            @click="deleteEvent(event.id)"
            class="delete-btn"
          >
            ×
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'

interface CalendarDay {
  date: Date
  isCurrentMonth: boolean
}

interface Event {
  id: string
  title: string
  description?: string
  date: string
  time: string
  type: 'meeting' | 'task' | 'reminder' | 'other'
}

const currentDate = ref(new Date())
const selectedDay = ref<CalendarDay | null>(null)
const events = ref<Event[]>([])
const newEvent = ref({
  title: '',
  description: '',
  date: '',
  time: '',
  type: 'meeting' as const
})

const weekDays = ['日', '一', '二', '三', '四', '五', '六']

const currentMonthYear = computed(() => {
  return currentDate.value.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long' })
})

const calendarDays = computed<(CalendarDay | null)[]>(() => {
  const year = currentDate.value.getFullYear()
  const month = currentDate.value.getMonth()
  const firstDay = new Date(year, month, 1)
  const lastDay = new Date(year, month + 1, 0)
  const daysInMonth = lastDay.getDate()
  const startWeekDay = firstDay.getDay()

  const days: (CalendarDay | null)[] = []

  // Add empty days for previous month
  for (let i = 0; i < startWeekDay; i++) {
    days.push(null)
  }

  // Add days for current month
  for (let i = 1; i <= daysInMonth; i++) {
    days.push({
      date: new Date(year, month, i),
      isCurrentMonth: true
    })
  }

  // Add empty days for next month to complete the grid
  const totalCells = Math.ceil(days.length / 7) * 7
  while (days.length < totalCells) {
    days.push(null)
  }

  return days
})

const prevMonth = () => {
  currentDate.value = new Date(currentDate.value.setMonth(currentDate.value.getMonth() - 1))
}

const nextMonth = () => {
  currentDate.value = new Date(currentDate.value.setMonth(currentDate.value.getMonth() + 1))
}

const isToday = (day: CalendarDay) => {
  const today = new Date()
  return (
    day.date.getDate() === today.getDate() &&
    day.date.getMonth() === today.getMonth() &&
    day.date.getFullYear() === today.getFullYear()
  )
}

const isSelected = (day: CalendarDay) => {
  return selectedDay.value && day.date.getTime() === selectedDay.value.date.getTime()
}

const selectDay = (day: CalendarDay | null) => {
  if (day) {
    selectedDay.value = day
    newEvent.value.date = day.date.toISOString().split('T')[0]
  }
}

const loadEvents = () => {
  const savedEvents = localStorage.getItem('events')
  if (savedEvents) {
    events.value = JSON.parse(savedEvents)
  }
}

const saveEvents = () => {
  localStorage.setItem('events', JSON.stringify(events.value))
}

const addEvent = () => {
  if (newEvent.value.title.trim() && newEvent.value.date && newEvent.value.time) {
    const event: Event = {
      ...newEvent.value,
      id: Date.now().toString()
    }
    events.value.push(event)
    saveEvents()
    newEvent.value = {
      title: '',
      description: '',
      date: selectedDay.value ? selectedDay.value.date.toISOString().split('T')[0] : '',
      time: '',
      type: 'meeting'
    }
  }
}

const deleteEvent = (id: string) => {
  events.value = events.value.filter(e => e.id !== id)
  saveEvents()
}

const getEventsForDay = (date: Date) => {
  const dateStr = date.toISOString().split('T')[0]
  return events.value.filter(e => e.date === dateStr).sort((a, b) => a.time.localeCompare(b.time))
}

onMounted(() => {
  loadEvents()
  selectDay(calendarDays.value.find(day => day && isToday(day)) || null)
})
</script>

<style scoped>
.calendar-container {
  gap: 20px;
}

.calendar-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.calendar-header h2 {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  color: #2d3748;
}

.calendar-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 2px;
  background-color: #e2e8f0;
  border-radius: 6px;
  overflow: hidden;
}

.day-header {
  padding: 12px;
  text-align: center;
  font-weight: 600;
  color: #4a5568;
  background-color: white;
}

.day-cell {
  min-height: 80px;
  padding: 4px;
  background-color: white;
  cursor: pointer;
  transition: background-color 0.2s ease;
  display: flex;
  flex-direction: column;
}

.day-cell:hover {
  background-color: #f7fafc;
}

.day-cell.empty {
  background-color: #f7fafc;
  cursor: default;
}

.day-cell.today {
  background-color: #ebf8ff;
}

.day-cell.selected {
  background-color: #bee3f8;
}

.day-number {
  font-size: 14px;
  font-weight: 500;
  padding: 2px 4px;
  border-radius: 3px;
  width: fit-content;
}

.day-cell.today .day-number {
  background-color: #4299e1;
  color: white;
}

.day-events {
  flex: 1;
  margin-top: 4px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  overflow: hidden;
}

.event-badge {
  font-size: 10px;
  font-weight: 600;
  padding: 1px 4px;
  border-radius: 3px;
  color: white;
  text-align: center;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.event-meeting {
  background-color: #4299e1;
}

.event-task {
  background-color: #48bb78;
}

.event-reminder {
  background-color: #ed8936;
}

.event-other {
  background-color: #9f7aea;
}

.event-form {
  gap: 12px;
  margin-bottom: 20px;
}

.events-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.event-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 12px;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  background-color: #f7fafc;
}

.event-item.event-meeting {
  border-left: 4px solid #4299e1;
}

.event-item.event-task {
  border-left: 4px solid #48bb78;
}

.event-item.event-reminder {
  border-left: 4px solid #ed8936;
}

.event-item.event-other {
  border-left: 4px solid #9f7aea;
}

.event-time {
  font-size: 13px;
  font-weight: 600;
  color: #4a5568;
  white-space: nowrap;
  margin-top: 2px;
}

.event-content {
  flex: 1;
}

.event-content h4 {
  font-size: 14px;
  font-weight: 600;
  color: #2d3748;
  margin: 0 0 4px 0;
}

.event-description {
  font-size: 13px;
  color: #718096;
  margin: 0;
  line-height: 1.4;
}

.delete-btn {
  width: 24px;
  height: 24px;
  border: none;
  background-color: #fc8181;
  color: white;
  border-radius: 50%;
  font-size: 16px;
  line-height: 24px;
  text-align: center;
  cursor: pointer;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0.7;
  transition: opacity 0.2s ease;
  margin-top: 2px;
}

.delete-btn:hover {
  opacity: 1;
  background-color: #f56565;
}
</style>