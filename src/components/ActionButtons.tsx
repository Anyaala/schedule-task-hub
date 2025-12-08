import { Mail, Plus, ListTodo } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ActionButtonsProps {
  onOpenEmailModal: () => void;
  onOpenTaskModal: () => void;
}

const ActionButtons = ({ onOpenEmailModal, onOpenTaskModal }: ActionButtonsProps) => {
  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-8 animate-slide-up">
      <Button
        variant="gradient"
        size="lg"
        onClick={onOpenEmailModal}
        className="flex-1 gap-3"
      >
        <Mail className="w-5 h-5" />
        Create New Email Schedule
      </Button>
      <Button
        variant="accent"
        size="lg"
        onClick={onOpenTaskModal}
        className="flex-1 gap-3"
      >
        <ListTodo className="w-5 h-5" />
        Add New Task
      </Button>
    </div>
  );
};

export default ActionButtons;
