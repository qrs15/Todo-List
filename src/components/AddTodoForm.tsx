import { useState } from "react";
import { Plus } from "lucide-react";

interface AddTodoFormProps {
  onAdd: (text: string) => void;
}

const AddTodoForm = ({ onAdd }: AddTodoFormProps) => {
  const [text, setText] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text.trim());
      setText("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a new task..."
        className="flex-1 rounded-lg border border-input bg-card px-4 py-3 font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow duration-200"
      />
      <button
        type="submit"
        className="flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 font-body font-medium text-primary-foreground transition-all duration-200 hover:opacity-90 active:scale-95 disabled:opacity-50"
        disabled={!text.trim()}
      >
        <Plus className="h-5 w-5" />
        <span className="hidden sm:inline">Add</span>
      </button>
    </form>
  );
};

export default AddTodoForm;
