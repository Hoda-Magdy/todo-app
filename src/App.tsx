import { Layout } from './components/Layout';
import { TodoForm } from './components/TodoForm';
import { TodoFilter } from './components/TodoFilter';
import { TodoList } from './components/TodoList';
import { useTodos } from './hooks/useTodos';

function App() {
  const {
    todos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    updateTodo,
    deleteTodo,
    clearCompleted,
    todoStats,
  } = useTodos();

  return (
    <Layout>
      <div className="bg-white rounded-lg shadow-lg p-6">
        <TodoForm onAddTodo={addTodo} />
        
        <TodoFilter
          currentFilter={filter}
          onFilterChange={setFilter}
          todoStats={todoStats}
        />
        
        <TodoList
          todos={todos}
          onToggle={toggleTodo}
          onUpdate={updateTodo}
          onDelete={deleteTodo}
        />
        
        {todoStats.completed > 0 && (
          <div className="mt-6 pt-4 border-t border-gray-200">
            <button
              onClick={clearCompleted}
              className="text-sm text-gray-500 hover:text-red-500 transition-colors"
            >
              Clear completed ({todoStats.completed})
            </button>
          </div>
        )}
      </div>
    </Layout>
  );
}

export default App
