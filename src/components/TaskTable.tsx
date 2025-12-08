import { useState } from "react";
import { Edit2, Trash2, ListTodo, Clock, Check, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Task } from "@/types";
import { toast } from "@/hooks/use-toast";

interface TaskTableProps {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onUpdateTask: (task: Task) => void;
}

const TaskTable = ({ tasks, onEdit, onDelete, onUpdateTask }: TaskTableProps) => {
  const [editingCell, setEditingCell] = useState<{ id: string; field: string } | null>(null);
  const [tempValues, setTempValues] = useState<Record<string, string>>({});

  const formatDate = (dateStr: string) => {
    if (!dateStr) return "";
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatTime = (timeStr: string) => {
    if (!timeStr) return "";
    const [hours, minutes] = timeStr.split(":");
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? "PM" : "AM";
    const hour12 = hour % 12 || 12;
    return `${hour12}:${minutes} ${ampm}`;
  };

  const handleCellEdit = (task: Task, field: keyof Task) => {
    setEditingCell({ id: task.id, field });
    setTempValues({ ...tempValues, [`${task.id}-${field}`]: task[field] as string });
  };

  const handleCellSave = (task: Task, field: keyof Task, value: string) => {
    const updatedTask = { ...task, [field]: value };
    onUpdateTask(updatedTask);
    setEditingCell(null);
    toast({
      title: "Task Updated",
      description: `${field.charAt(0).toUpperCase() + field.slice(1)} has been updated`,
    });
  };

  const handleRemarksChange = (task: Task, value: "Completed" | "Pending") => {
    const updatedTask = { ...task, remarks: value };
    onUpdateTask(updatedTask);
    toast({
      title: "Status Updated",
      description: `Task marked as ${value}`,
    });
  };

  if (tasks.length === 0) {
    return (
      <div className="bg-card rounded-xl border border-border p-8 text-center animate-fade-in">
        <div className="flex justify-center mb-4">
          <div className="p-4 rounded-full bg-muted">
            <ListTodo className="w-8 h-8 text-muted-foreground" />
          </div>
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">No Tasks Yet</h3>
        <p className="text-muted-foreground">
          Click "Add New Task" to create your first task
        </p>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden shadow-card animate-slide-up">
      <div className="p-4 border-b border-border flex items-center gap-2">
        <div className="p-2 rounded-lg gradient-accent">
          <ListTodo className="w-4 h-4 text-accent-foreground" />
        </div>
        <h2 className="text-lg font-semibold font-display">Tasks</h2>
        <Badge variant="secondary" className="ml-auto">
          {tasks.length} {tasks.length === 1 ? "task" : "tasks"}
        </Badge>
      </div>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="w-16">S/N</TableHead>
              <TableHead className="min-w-[200px]">Action</TableHead>
              <TableHead className="min-w-[180px]">Timeline</TableHead>
              <TableHead className="min-w-[200px]">Note</TableHead>
              <TableHead className="min-w-[130px]">Remarks</TableHead>
              <TableHead className="text-right w-24">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tasks.map((task, index) => (
              <TableRow key={task.id} className="hover:bg-muted/30 transition-colors">
                <TableCell className="font-medium text-muted-foreground">
                  {index + 1}
                </TableCell>
                <TableCell>
                  {editingCell?.id === task.id && editingCell?.field === "action" ? (
                    <Textarea
                      autoFocus
                      value={tempValues[`${task.id}-action`] || task.action}
                      onChange={(e) =>
                        setTempValues({ ...tempValues, [`${task.id}-action`]: e.target.value })
                      }
                      onBlur={() =>
                        handleCellSave(task, "action", tempValues[`${task.id}-action`] || task.action)
                      }
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          handleCellSave(task, "action", tempValues[`${task.id}-action`] || task.action);
                        }
                      }}
                      className="min-h-[60px] bg-background"
                    />
                  ) : (
                    <div
                      className="cursor-pointer hover:bg-muted/50 p-2 rounded-md min-h-[40px] transition-colors"
                      onClick={() => handleCellEdit(task, "action")}
                    >
                      {task.action || <span className="text-muted-foreground italic">Click to add action...</span>}
                    </div>
                  )}
                </TableCell>
                <TableCell>
                  {editingCell?.id === task.id && editingCell?.field === "timeline" ? (
                    <div className="flex flex-col gap-2">
                      <Input
                        type="date"
                        value={tempValues[`${task.id}-timeline`] || task.timeline}
                        onChange={(e) =>
                          setTempValues({ ...tempValues, [`${task.id}-timeline`]: e.target.value })
                        }
                        className="bg-background"
                      />
                      <Input
                        type="time"
                        value={tempValues[`${task.id}-timelineTime`] || task.timelineTime}
                        onChange={(e) =>
                          setTempValues({ ...tempValues, [`${task.id}-timelineTime`]: e.target.value })
                        }
                        onBlur={() => {
                          const updatedTask = {
                            ...task,
                            timeline: tempValues[`${task.id}-timeline`] || task.timeline,
                            timelineTime: tempValues[`${task.id}-timelineTime`] || task.timelineTime,
                          };
                          onUpdateTask(updatedTask);
                          setEditingCell(null);
                        }}
                        className="bg-background"
                      />
                    </div>
                  ) : (
                    <div
                      className="cursor-pointer hover:bg-muted/50 p-2 rounded-md transition-colors"
                      onClick={() => handleCellEdit(task, "timeline")}
                    >
                      <div className="flex items-center gap-1">
                        {task.timeline ? formatDate(task.timeline) : <span className="text-muted-foreground italic">Set date...</span>}
                      </div>
                      {task.timelineTime && (
                        <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                          <Clock className="w-3 h-3" />
                          {formatTime(task.timelineTime)}
                        </div>
                      )}
                    </div>
                  )}
                </TableCell>
                <TableCell>
                  {editingCell?.id === task.id && editingCell?.field === "note" ? (
                    <Textarea
                      autoFocus
                      value={tempValues[`${task.id}-note`] || task.note}
                      onChange={(e) =>
                        setTempValues({ ...tempValues, [`${task.id}-note`]: e.target.value })
                      }
                      onBlur={() =>
                        handleCellSave(task, "note", tempValues[`${task.id}-note`] || task.note)
                      }
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          handleCellSave(task, "note", tempValues[`${task.id}-note`] || task.note);
                        }
                      }}
                      className="min-h-[60px] bg-background"
                    />
                  ) : (
                    <div
                      className="cursor-pointer hover:bg-muted/50 p-2 rounded-md min-h-[40px] transition-colors"
                      onClick={() => handleCellEdit(task, "note")}
                    >
                      {task.note || <span className="text-muted-foreground italic">Click to add note...</span>}
                    </div>
                  )}
                </TableCell>
                <TableCell>
                  <Select
                    value={task.remarks}
                    onValueChange={(value) => handleRemarksChange(task, value as "Completed" | "Pending")}
                  >
                    <SelectTrigger className={`w-[120px] ${
                      task.remarks === "Completed" 
                        ? "bg-success/10 border-success/30 text-success" 
                        : "bg-warning/10 border-warning/30 text-warning"
                    }`}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-popover border-border">
                      <SelectItem value="Pending">
                        <div className="flex items-center gap-2">
                          <AlertCircle className="w-4 h-4 text-warning" />
                          Pending
                        </div>
                      </SelectItem>
                      <SelectItem value="Completed">
                        <div className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-success" />
                          Completed
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onEdit(task)}
                      className="hover:bg-primary/10 hover:text-primary"
                    >
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onDelete(task.id)}
                      className="hover:bg-destructive/10 hover:text-destructive"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default TaskTable;
