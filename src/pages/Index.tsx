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
import { useEffect } from "react"; // Import useEffect

const Index = () => {
  console.log("VITE_API_BASE_URL:", import.meta.env.VITE_API_BASE_URL);

  const [emails, setEmails] = useState<ScheduledEmail[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingEmail, setEditingEmail] = useState<ScheduledEmail | null>(null);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // Function to fetch emails from the backend
  const fetchEmails = async () => {
    try {
      const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
      const response = await fetch(`${API_BASE_URL}/emails`);
      if (!response.ok) {
        throw new Error("Failed to fetch emails");
      }
      const data: ScheduledEmail[] = await response.json();
      setEmails(data);
    } catch (error) {
      toast({
        title: "Error",
        description: `Failed to load emails: ${(error as Error).message}`,
        variant: "destructive",
      });
    }
  };

  // Function to fetch tasks from the backend
  const fetchTasks = async () => {
    try {
      const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
      const response = await fetch(`${API_BASE_URL}/tasks`);
      if (!response.ok) {
        throw new Error("Failed to fetch tasks");
      }
      const data: Task[] = await response.json();
      setTasks(data);
    } catch (error) {
      toast({
        title: "Error",
        description: `Failed to load tasks: ${(error as Error).message}`,
        variant: "destructive",
      });
    }
  };

  // Fetch data on component mount
  useEffect(() => {
    fetchEmails();
    fetchTasks(); // Fetch tasks as well
  }, []);

  // ======================\\
  // EMAIL HANDLERS
  // ======================\\

  const handleSaveEmail = async (
    emailData: Omit<ScheduledEmail, "id" | "status">
  ) => {
    try {
      const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

      if (editingEmail) {
        // Update existing email via backend PATCH endpoint
        const response = await fetch(
          `${API_BASE_URL}/emails/${editingEmail.id}`,
          {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(emailData),
          }
        );

        if (!response.ok) {
          const errorData = await response.json();
          console.error(
            "Failed to update email:",
            response.status,
            response.statusText,
            errorData
          );
          throw new Error(
            `Failed to update email: ${
              errorData.message || response.statusText
            }`
          );
        }

        // After updating, re-fetch all emails to get the latest status
        fetchEmails();
      } else {
        // Create new email
        const response = await fetch(`${API_BASE_URL}/emails`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(emailData),
        });

        if (!response.ok) {
          const errorData = await response.json();
          console.error(
            "Failed to schedule email:",
            response.status,
            response.statusText,
            errorData
          );
          throw new Error(
            `Failed to schedule email: ${
              errorData.message || response.statusText
            }`
          );
        }

        // After creating, re-fetch all emails to get the latest status
        fetchEmails();
      }

      setEditingEmail(null);

      toast({
        title: editingEmail ? "Email Updated" : "Email Scheduled",
        description: `Your email has been ${
          editingEmail ? "updated" : "scheduled"
        } successfully`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: (error as Error).message,
        variant: "destructive",
      });
    }
  };

  const handleEditEmail = (email: ScheduledEmail) => {
    setEditingEmail(email);
    setIsEmailModalOpen(true);
  };

  const handleDeleteEmail = async (id: string) => {
    try {
      const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

      const response = await fetch(`${API_BASE_URL}/emails/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Failed to delete email");

      // After deleting, re-fetch all emails
      fetchEmails();

      toast({
        title: "Email Deleted",
        description: "The scheduled email has been removed",
        variant: "destructive",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: (error as Error).message,
        variant: "destructive",
      });
    }
  };

  // ======================\\
  // TASK HANDLERS
  // ======================\\

  const handleSaveTask = async (taskData: Omit<Task, "id">) => {
    try {
      const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

      if (editingTask) {
        // Update existing task via backend PATCH endpoint
        const response = await fetch(
          `${API_BASE_URL}/tasks/${editingTask.id}`,
          {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(taskData),
          }
        );

        if (!response.ok) {
          const errorData = await response.json();
          console.error(
            "Failed to update task:",
            response.status,
            response.statusText,
            errorData
          );
          throw new Error(
            `Failed to update task: ${errorData.message || response.statusText}`
          );
        }
      } else {
        // Create new task via backend POST endpoint
        const response = await fetch(`${API_BASE_URL}/tasks`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(taskData),
        });

        if (!response.ok) {
          const errorData = await response.json();
          console.error(
            "Failed to create task:",
            response.status,
            response.statusText,
            errorData
          );
          throw new Error(
            `Failed to create task: ${errorData.message || response.statusText}`
          );
        }
      }

      fetchTasks(); // Re-fetch tasks to get the latest data
      setEditingTask(null);

      toast({
        title: editingTask ? "Task Updated" : "Task Added",
        description: `Your task has been ${
          editingTask ? "updated" : "added"
        } successfully`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: (error as Error).message,
        variant: "destructive",
      });
    }
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsTaskModalOpen(true);
  };

  const handleDeleteTask = async (id: string) => {
    try {
      const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

      const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete task");
      }

      fetchTasks(); // Re-fetch tasks after deletion

      toast({
        title: "Task Deleted",
        description: "The task has been removed",
        variant: "destructive",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: (error as Error).message,
        variant: "destructive",
      });
    }
  };

  const handleUpdateTask = async (updatedTask: Task) => {
    try {
      const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

      const response = await fetch(
        `${API_BASE_URL}/tasks/${updatedTask.id}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updatedTask),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        console.error(
          "Failed to update task:",
          response.status,
          response.statusText,
          errorData
        );
        throw new Error(
          `Failed to update task: ${errorData.message || response.statusText}`
        );
      }

      fetchTasks(); // Re-fetch tasks after update
      toast({
        title: "Task Updated",
        description: "Task has been updated successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: (error as Error).message,
        variant: "destructive",
      });
    }
  };

  // ======================
  // MODAL CLOSE HANDLERS
  // ======================

  const handleCloseEmailModal = () => {
    setIsEmailModalOpen(false);
    setEditingEmail(null);
  };

  const handleCloseTaskModal = () => {
    setIsTaskModalOpen(false);
    setEditingTask(null);
  };

  // ======================
  // UI
  // ======================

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