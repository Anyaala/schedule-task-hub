import { useState } from "react";
import { Plus, Mail, ListTodo, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FloatingButtonProps {
  onOpenEmailModal: () => void;
  onOpenTaskModal: () => void;
}

const FloatingButton = ({ onOpenEmailModal, onOpenTaskModal }: FloatingButtonProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 flex flex-col items-end gap-3 sm:hidden z-50">
      {isOpen && (
        <>
          <Button
            variant="gradient"
            size="icon"
            onClick={() => {
              onOpenEmailModal();
              setIsOpen(false);
            }}
            className="w-12 h-12 rounded-full shadow-lg animate-scale-in"
          >
            <Mail className="w-5 h-5" />
          </Button>
          <Button
            variant="accent"
            size="icon"
            onClick={() => {
              onOpenTaskModal();
              setIsOpen(false);
            }}
            className="w-12 h-12 rounded-full shadow-lg animate-scale-in"
          >
            <ListTodo className="w-5 h-5" />
          </Button>
        </>
      )}
      <Button
        variant={isOpen ? "secondary" : "gradient"}
        size="icon"
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full shadow-xl"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Plus className="w-6 h-6" />}
      </Button>
    </div>
  );
};

export default FloatingButton;
