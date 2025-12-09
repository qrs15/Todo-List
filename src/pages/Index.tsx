import { useState, useEffect } from "react";
import { ClipboardList } from "lucide-react";
import TodoItem from "@/components/TodoItem";
import AddTodoForm from "@/components/AddTodoForm";
import ThemeToggle from "@/components/ThemeToggle";

interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

const STORAGE_KEY = "my-tasks-todos";

const getInitialTodos = (): Todo[] => {
  if (typeof window === "undefined") return [];
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return [];
    }
  }
  return [
    { id: "1", text: "Do My Homeworks", completed: true },
    { id: "2", text: "Clean My Room", completed: false },
    { id: "3", text: "Buy Flowers", completed: false },
  ];
};

const Index = () => {
  const [todos, setTodos] = useState<Todo[]>(getInitialTodos);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      text,
      completed: false,
    };
    setTodos([newTodo, ...todos]);
  };

  const toggleTodo = (id: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const completedCount = todos.filter((t) => t.completed).length;
  const totalCount = todos.length;

  return (
    <div className="min-h-screen bg-background px-4 py-12 transition-colors duration-300 sm:py-16">
      {/* Theme Toggle */}
      <div className="fixed right-4 top-4 z-50">
        <ThemeToggle />
      </div>

      <div className="mx-auto max-w-lg">
        {/* Header */}
        <header className="mb-8 text-center">
          <div className="mb-4 inline-flex items-center justify-center rounded-2xl bg-primary/10 p-3">
            <ClipboardList className="h-8 w-8 text-primary" />
          </div>
          <h1 className="font-display text-4xl font-bold text-foreground sm:text-5xl">
            My Tasks
          </h1>
          <p className="mt-2 font-body text-muted-foreground">
            {totalCount === 0
              ? "No tasks yet. Add one below!"
              : `${completedCount} of ${totalCount} completed`}
          </p>
        </header>

        {/* Add Todo Form */}
        <div className="mb-6">
          <AddTodoForm onAdd={addTodo} />
        </div>

        {/* Todo List */}
        <div className="space-y-3">
          {todos.map((todo) => (
            <div key={todo.id} className="animate-fade-in-up">
              <TodoItem
                id={todo.id}
                text={todo.text}
                completed={todo.completed}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
              />
            </div>
          ))}
        </div>

        {/* Empty State */}
        {todos.length === 0 && (
          <div className="mt-12 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
              <ClipboardList className="h-8 w-8 text-muted-foreground" />
            </div>
            <p className="font-body text-lg text-muted-foreground">
              All done! Time to relax.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;
