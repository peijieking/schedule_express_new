import React from 'react';
import './styles/globals.css';
import TaskForm from './components/TaskForm';
import Filter from './components/Filter';
import Stats from './components/Stats';
import TaskList from './components/TaskList';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">待办事项管理</h1>
          <p className="text-gray-600">轻松管理您的日常任务</p>
        </header>

        <main>
          <TaskForm />
          <Filter />
          <Stats />
          <TaskList />
        </main>
      </div>
    </div>
  );
}

export default App;
