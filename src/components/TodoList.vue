<template>
  <div class="todo-container">
    <div class="card">
      <h2>待办事项</h2>
      <form @submit.prevent="addTodo" class="todo-form">
        <div class="form-group">
          <input
            v-model="newTodo.title"
            type="text"
            placeholder="添加新的待办事项..."
            required
          />
        </div>
        <div class="form-group">
          <textarea
            v-model="newTodo.description"
            placeholder="描述（可选）"
            rows="2"
          ></textarea>
        </div>
        <div class="form-group flex gap-2">
          <input
            v-model="newTodo.dueDate"
            type="date"
          />
          <select
            v-model="newTodo.priority"
            class="flex-1"
          >
            <option value="low">低优先级</option>
            <option value="medium">中优先级</option>
            <option value="high">高优先级</option>
          </select>
        </div>
        <button type="submit" class="btn btn-primary w-full">
          添加
        </button>
      </form>
    </div>

    <div class="grid grid-3">
      <div class="card">
        <h3 class="mb-4">待完成</h3>
        <div class="todo-list">
          <div
            v-for="todo in todos.filter(t => !t.completed)"
            :key="todo.id"
            class="todo-item"
            :class="`priority-${todo.priority}`"
          >
            <div class="todo-content">
              <div class="todo-header">
                <input
                  v-model="todo.completed"
                  type="checkbox"
                  @change="updateTodo(todo)"
                />
                <h4>{{ todo.title }}</h4>
              </div>
              <p v-if="todo.description" class="todo-description">
                {{ todo.description }}
              </p>
              <div class="todo-meta">
                <span v-if="todo.dueDate" class="due-date">
                  {{ formatDate(todo.dueDate) }}
                </span>
                <span class="priority-badge">{{ getPriorityLabel(todo.priority) }}</span>
              </div>
            </div>
            <button
              @click="deleteTodo(todo.id)"
              class="delete-btn"
            >
              ×
            </button>
          </div>
        </div>
      </div>

      <div class="card">
        <h3 class="mb-4">已完成</h3>
        <div class="todo-list">
          <div
            v-for="todo in todos.filter(t => t.completed)"
            :key="todo.id"
            class="todo-item completed"
          >
            <div class="todo-content">
              <div class="todo-header">
                <input
                  v-model="todo.completed"
                  type="checkbox"
                  @change="updateTodo(todo)"
                />
                <h4>{{ todo.title }}</h4>
              </div>
              <p v-if="todo.description" class="todo-description">
                {{ todo.description }}
              </p>
              <div class="todo-meta">
                <span v-if="todo.dueDate" class="due-date">
                  {{ formatDate(todo.dueDate) }}
                </span>
                <span class="priority-badge">{{ getPriorityLabel(todo.priority) }}</span>
              </div>
            </div>
            <button
              @click="deleteTodo(todo.id)"
              class="delete-btn"
            >
              ×
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

interface Todo {
  id: string
  title: string
  description?: string
  dueDate?: string
  priority: 'low' | 'medium' | 'high'
  completed: boolean
  createdAt: Date
}

const todos = ref<Todo[]>([])
const newTodo = ref({
  title: '',
  description: '',
  dueDate: '',
  priority: 'medium' as const,
  completed: false,
  createdAt: new Date()
})

const loadTodos = () => {
  const savedTodos = localStorage.getItem('todos')
  if (savedTodos) {
    todos.value = JSON.parse(savedTodos)
  }
}

const saveTodos = () => {
  localStorage.setItem('todos', JSON.stringify(todos.value))
}

const addTodo = () => {
  if (newTodo.value.title.trim()) {
    const todo: Todo = {
      ...newTodo.value,
      id: Date.now().toString(),
      createdAt: new Date()
    }
    todos.value.push(todo)
    saveTodos()
    newTodo.value = {
      title: '',
      description: '',
      dueDate: '',
      priority: 'medium',
      completed: false,
      createdAt: new Date()
    }
  }
}

const updateTodo = (todo: Todo) => {
  saveTodos()
}

const deleteTodo = (id: string) => {
  todos.value = todos.value.filter(t => t.id !== id)
  saveTodos()
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('zh-CN')
}

const getPriorityLabel = (priority: string) => {
  const labels: Record<string, string> = {
    low: '低',
    medium: '中',
    high: '高'
  }
  return labels[priority] || '中'
}

onMounted(() => {
  loadTodos()
})
</script>

<style scoped>
.todo-container {
  gap: 20px;
}

.todo-form {
  gap: 12px;
}

.flex {
  display: flex;
}

.gap-2 {
  gap: 8px;
}

.w-full {
  width: 100%;
}

.todo-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.todo-item {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 12px;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  background-color: #f7fafc;
  transition: all 0.2s ease;
}

.todo-item:hover {
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.todo-item.priority-high {
  border-left: 4px solid #f56565;
}

.todo-item.priority-medium {
  border-left: 4px solid #ed8936;
}

.todo-item.priority-low {
  border-left: 4px solid #48bb78;
}

.todo-item.completed {
  opacity: 0.6;
}

.todo-item.completed h4 {
  text-decoration: line-through;
}

.todo-content {
  flex: 1;
  margin-right: 12px;
}

.todo-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}

.todo-header h4 {
  flex: 1;
  font-size: 14px;
  font-weight: 600;
  color: #2d3748;
  margin: 0;
}

.todo-description {
  font-size: 13px;
  color: #718096;
  margin: 4px 0;
  line-height: 1.4;
}

.todo-meta {
  display: flex;
  gap: 8px;
  margin-top: 6px;
  flex-wrap: wrap;
}

.due-date {
  font-size: 12px;
  color: #4a5568;
  background-color: #e2e8f0;
  padding: 2px 6px;
  border-radius: 3px;
}

.priority-badge {
  font-size: 12px;
  font-weight: 500;
  padding: 2px 6px;
  border-radius: 3px;
  color: white;
}

.priority-badge.low {
  background-color: #48bb78;
}

.priority-badge.medium {
  background-color: #ed8936;
}

.priority-badge.high {
  background-color: #f56565;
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
}

.delete-btn:hover {
  opacity: 1;
  background-color: #f56565;
}
</style>