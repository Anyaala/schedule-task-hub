import { useState, useEffect } from "react";
import { ListTodo, Calendar, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Task } from "@/types";
import { toast } from "@/hooks/use-toast";

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (task: Omit<Task, "id">) => void;
  editingTask?: Task | null;
}

const TaskModal = ({
  isOpen,
  onClose,
  onSave,
  editingTask,
}: TaskModalProps) => {
  const [action, setAction] = useState("");
  const [timeline, setTimeline] = useState("");
  const [timelineTime, setTimelineTime] = useState("");
  const [note, setNote] = useState("");
  const [remarks, setRemarks] = useState<"Completed" | "Pending">("Pending");

  useEffect(() => {
    if (editingTask) {
      setAction(editingTask.action);
      setTimeline(editingTask.timeline);
      setTimelineTime(editingTask.timelineTime);
      setNote(editingTask.note);
      setRemarks(editingTask.remarks);
    } else {
      resetForm();
    }
  }, [editingTask, isOpen]);

  const resetForm = () => {
    setAction("");
    setTimeline("");
    setTimelineTime("");
    setNote("");
    setRemarks("Pending");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!action || !timeline || !timelineTime) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    onSave({
      action,
      timeline,
      timelineTime,
      note,
      remarks,
    });

    resetForm();
    onClose();
    toast({
      title: editingTask ? "Task Updated" : "Task Added",
      description: `Your task has been ${editingTask ? "updated" : "added"} successfully`,
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] bg-card border-border">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl font-display">
            <div className="p-2 rounded-lg gradient-accent">
              <ListTodo className="w-5 h-5 text-accent-foreground" />
            </div>
            {editingTask ? "Edit Task" : "Add New Task"}
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="action">Action *</Label>
            <Textarea
              id="action"
              value={action}
              onChange={(e) => setAction(e.target.value)}
              placeholder="Describe the action to be taken..."
              rows={3}
              className="bg-background resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="timeline" className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Timeline Date *
              </Label>
              <Input
                id="timeline"
                type="date"
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                className="bg-background"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="timelineTime" className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Timeline Time *
              </Label>
              <Input
                id="timelineTime"
                type="time"
                value={timelineTime}
                onChange={(e) => setTimelineTime(e.target.value)}
                className="bg-background"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="note">Note</Label>
            <Textarea
              id="note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Add any additional notes..."
              rows={3}
              className="bg-background resize-none"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="remarks">Remarks</Label>
            <div className="flex gap-2">
              <Button
                type="button"
                variant={remarks === "Pending" ? "default" : "outline"}
                onClick={() => setRemarks("Pending")}
                className="flex-1"
              >
                Pending
              </Button>
              <Button
                type="button"
                variant={remarks === "Completed" ? "success" : "outline"}
                onClick={() => setRemarks("Completed")}
                className="flex-1"
              >
                Completed
              </Button>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" variant="accent" className="flex-1">
              {editingTask ? "Update Task" : "Save Task"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default TaskModal;
