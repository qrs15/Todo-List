import { Check, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface TodoItemProps {
  id: string;
  text: string;
  completed: boolean;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const TodoItem = ({ id, text, completed, onToggle, onDelete }: TodoItemProps) => {
  const [isDeleting, setIsDeleting] = useState(false);
  const [justCompleted, setJustCompleted] = useState(false);

  const handleToggle = () => {
    if (!completed) {
      setJustCompleted(true);
      setTimeout(() => setJustCompleted(false), 300);
    }
    onToggle(id);
  };

  const handleDelete = () => {
    setIsDeleting(true);
    setTimeout(() => onDelete(id), 300);
  };

  return (
    <div
      className={cn(
        "group flex items-center gap-4 rounded-lg bg-card p-4 shadow-soft transition-all duration-300 hover:shadow-lifted",
        isDeleting && "animate-fade-out-right"
      )}
    >
      <button
        onClick={handleToggle}
        className={cn(
          "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-200",
          completed
            ? "border-accent bg-accent"
            : "border-muted-foreground/30 hover:border-primary",
          justCompleted && "animate-check-bounce"
        )}
        aria-label={completed ? "Mark as incomplete" : "Mark as complete"}
      >
        {completed && <Check className="h-4 w-4 text-accent-foreground" strokeWidth={3} />}
      </button>

      <span
        className={cn(
          "flex-1 font-body text-base transition-all duration-200",
          completed && "text-muted-foreground line-through"
        )}
      >
        {text}
      </span>

      <button
        onClick={handleDelete}
        className="opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        aria-label="Delete task"
      >
        <Trash2 className="h-5 w-5 text-muted-foreground transition-colors hover:text-destructive" />
      </button>
    </div>
  );
};

export default TodoItem;
