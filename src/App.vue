<template>
  <div class="app-container">
    <header class="app-header">
      <h1>Schedule Express</h1>
      <nav class="nav-tabs">
        <button 
          v-for="tab in tabs" 
          :key="tab.id"
          class="nav-tab"
          :class="{ active: activeTab === tab.id }"
          @click="activeTab = tab.id"
        >
          {{ tab.name }}
        </button>
      </nav>
    </header>

    <main class="app-main">
      <component :is="activeTabComponent" />
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import TodoList from './components/TodoList.vue'
import Calendar from './components/Calendar.vue'
import Reminders from './components/Reminders.vue'
import Notes from './components/Notes.vue'

interface Tab {
  id: string
  name: string
  component: any
}

const tabs: Tab[] = [
  { id: 'todos', name: '待办事项', component: TodoList },
  { id: 'calendar', name: '日历', component: Calendar },
  { id: 'reminders', name: '提醒', component: Reminders },
  { id: 'notes', name: '备忘', component: Notes }
]

const activeTab = ref('todos')

const activeTabComponent = computed(() => {
  const tab = tabs.find(t => t.id === activeTab.value)
  return tab ? tab.component : TodoList
})
</script>

<style scoped>
.app-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background-color: #f5f7fa;
}

.app-header {
  background-color: white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  padding: 0 20px;
  z-index: 10;
}

.app-header h1 {
  font-size: 24px;
  font-weight: 700;
  color: #2d3748;
  margin: 0;
  padding: 20px 0;
  border-bottom: 1px solid #e2e8f0;
}

.nav-tabs {
  display: flex;
  gap: 4px;
  padding: 10px 0;
}

.nav-tab {
  padding: 8px 16px;
  border: none;
  background-color: transparent;
  color: #718096;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  border-radius: 4px;
  transition: all 0.2s ease;
}

.nav-tab:hover {
  background-color: #f7fafc;
  color: #4a5568;
}

.nav-tab.active {
  background-color: #4299e1;
  color: white;
}

.app-main {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
}
</style>