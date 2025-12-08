import { useState } from "react";
import Header from "@/components/Header";
import ActionButtons from "@/components/ActionButtons";
import EmailScheduleModal from "@/components/EmailScheduleModal";
import TaskModal from "@/components/TaskModal";
import EmailTable from "@/components/EmailTable";
import TaskTable from "@/components/TaskTable";
import FloatingButton from "@/components/FloatingButton";
import { ScheduledEmail, Task } from "@/types";
import { toast } from "@/hooks/use-toast";

const Index = () => {
  const [emails, setEmails] = useState<ScheduledEmail[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingEmail, setEditingEmail] = useState<ScheduledEmail | null>(null);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // Email handlers
  const handleSaveEmail = (emailData: Omit<ScheduledEmail, "id" | "status">) => {
    if (editingEmail) {
      setEmails((prev) =>
        prev.map((email) =>
          email.id === editingEmail.id
            ? { ...emailData, id: editingEmail.id, status: "Pending" as const }
            : email
        )
      );
    } else {
      const newEmail: ScheduledEmail = {
        ...emailData,
        id: crypto.randomUUID(),
        status: "Pending",
      };
      setEmails((prev) => [...prev, newEmail]);
    }
    setEditingEmail(null);
  };

  const handleEditEmail = (email: ScheduledEmail) => {
    setEditingEmail(email);
    setIsEmailModalOpen(true);
  };

  const handleDeleteEmail = (id: string) => {
    setEmails((prev) => prev.filter((email) => email.id !== id));
    toast({
      title: "Email Deleted",
      description: "The scheduled email has been removed",
      variant: "destructive",
    });
  };

  // Task handlers
  const handleSaveTask = (taskData: Omit<Task, "id">) => {
    if (editingTask) {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === editingTask.id
            ? { ...taskData, id: editingTask.id }
            : task
        )
      );
    } else {
      const newTask: Task = {
        ...taskData,
        id: crypto.randomUUID(),
      };
      setTasks((prev) => [...prev, newTask]);
    }
    setEditingTask(null);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsTaskModalOpen(true);
  };

  const handleDeleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
    toast({
      title: "Task Deleted",
      description: "The task has been removed",
      variant: "destructive",
    });
  };

  const handleUpdateTask = (updatedTask: Task) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === updatedTask.id ? updatedTask : task))
    );
  };

  const handleCloseEmailModal = () => {
    setIsEmailModalOpen(false);
    setEditingEmail(null);
  };

  const handleCloseTaskModal = () => {
    setIsTaskModalOpen(false);
    setEditingTask(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-6xl py-8 px-4 sm:px-6 lg:px-8">
        <Header />
        
        <ActionButtons
          onOpenEmailModal={() => setIsEmailModalOpen(true)}
          onOpenTaskModal={() => setIsTaskModalOpen(true)}
        />

        <div className="space-y-8">
          <EmailTable
            emails={emails}
            onEdit={handleEditEmail}
            onDelete={handleDeleteEmail}
          />

          <TaskTable
            tasks={tasks}
            onEdit={handleEditTask}
            onDelete={handleDeleteTask}
            onUpdateTask={handleUpdateTask}
          />
        </div>
      </div>

      <EmailScheduleModal
        isOpen={isEmailModalOpen}
        onClose={handleCloseEmailModal}
        onSave={handleSaveEmail}
        editingEmail={editingEmail}
      />

      <TaskModal
        isOpen={isTaskModalOpen}
        onClose={handleCloseTaskModal}
        onSave={handleSaveTask}
        editingTask={editingTask}
      />

      <FloatingButton
        onOpenEmailModal={() => setIsEmailModalOpen(true)}
        onOpenTaskModal={() => setIsTaskModalOpen(true)}
      />
    </div>
  );
};

export default Index;
