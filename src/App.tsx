import React from 'react';
import { useTasks } from './hooks/useTasks';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import Filter from './components/Filter';
import './index.css';

const App: React.FC = () => {
  const {
    tasks,
    filter,
    editingTask,
    setFilter,
    addTask,
    toggleTask,
    deleteTask,
    startEditing,
    cancelEditing,
    saveEditing,
    reorderTasks,
  } = useTasks();

  return (
    <div className="container">
      <header className="header">
        <h1>待办事项管理</h1>
      </header>
      <main className="main">
        <TaskForm
          onSubmit={editingTask ? saveEditing : addTask}
          editingTask={editingTask}
          onCancel={cancelEditing}
        />
        <Filter currentFilter={filter} onFilterChange={setFilter} />
        <TaskList
          tasks={tasks}
          onToggle={toggleTask}
          onDelete={deleteTask}
          onEdit={startEditing}
          onReorder={reorderTasks}
        />
      </main>
    </div>
  );
};

export default App;
