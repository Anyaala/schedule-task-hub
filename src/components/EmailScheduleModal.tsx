import { useState, useEffect } from "react";
import { X, Mail, Calendar, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScheduledEmail, EmailCategory } from "@/types";
import { toast } from "@/hooks/use-toast";

interface EmailScheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (email: Omit<ScheduledEmail, "id" | "status">) => void;
  editingEmail?: ScheduledEmail | null;
}

const categories: EmailCategory[] = [
  "Accreditation",
  "Meeting",
  "Task",
  "Follow-up",
  "Custom",
];

const EmailScheduleModal = ({
  isOpen,
  onClose,
  onSave,
  editingEmail,
}: EmailScheduleModalProps) => {
  const [subject, setSubject] = useState("");
  const [recipient, setRecipient] = useState("");
  const [message, setMessage] = useState("");
  const [category, setCategory] = useState<EmailCategory>("Task");
  const [customCategory, setCustomCategory] = useState("");
  const [scheduledDate, setScheduledDate] = useState("");
  const [scheduledTime, setScheduledTime] = useState("");

  useEffect(() => {
    if (editingEmail) {
      setSubject(editingEmail.subject);
      setRecipient(editingEmail.recipient);
      setMessage(editingEmail.message);
      setCategory(editingEmail.category as EmailCategory);
      setCustomCategory(editingEmail.customCategory || "");
      setScheduledDate(editingEmail.scheduledDate);
      setScheduledTime(editingEmail.scheduledTime);
    } else {
      resetForm();
    }
  }, [editingEmail, isOpen]);

  const resetForm = () => {
    setSubject("");
    setRecipient("");
    setMessage("");
    setCategory("Task");
    setCustomCategory("");
    setScheduledDate("");
    setScheduledTime("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!subject || !recipient || !message || !scheduledDate || !scheduledTime) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    if (category === "Custom" && !customCategory) {
      toast({
        title: "Validation Error",
        description: "Please enter a custom category",
        variant: "destructive",
      });
      return;
    }

    onSave({
      subject,
      recipient,
      message,
      category: category === "Custom" ? customCategory : category,
      customCategory: category === "Custom" ? customCategory : undefined,
      scheduledDate,
      scheduledTime,
    });

    resetForm();
    onClose();
    toast({
      title: editingEmail ? "Email Updated" : "Email Scheduled",
      description: `Your email has been ${editingEmail ? "updated" : "scheduled"} successfully`,
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] bg-card border-border">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl font-display">
            <div className="p-2 rounded-lg gradient-primary">
              <Mail className="w-5 h-5 text-primary-foreground" />
            </div>
            {editingEmail ? "Edit Email Schedule" : "Create New Email Schedule"}
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="subject">Email Subject</Label>
            <Input
              id="subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Enter email subject"
              className="bg-background"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="recipient">Recipient Email</Label>
            <Input
              id="recipient"
              type="email"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              placeholder="recipient@example.com"
              className="bg-background"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Message Body</Label>
            <Textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Enter your message..."
              rows={4}
              className="bg-background resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date" className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Schedule Date
              </Label>
              <Input
                id="date"
                type="date"
                value={scheduledDate}
                onChange={(e) => setScheduledDate(e.target.value)}
                className="bg-background"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="time" className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Schedule Time
              </Label>
              <Input
                id="time"
                type="time"
                value={scheduledTime}
                onChange={(e) => setScheduledTime(e.target.value)}
                className="bg-background"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Select value={category} onValueChange={(val) => setCategory(val as EmailCategory)}>
              <SelectTrigger className="bg-background">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {category === "Custom" && (
            <div className="space-y-2 animate-fade-in">
              <Label htmlFor="customCategory">Custom Category Name</Label>
              <Input
                id="customCategory"
                value={customCategory}
                onChange={(e) => setCustomCategory(e.target.value)}
                placeholder="Enter custom category"
                className="bg-background"
              />
            </div>
          )}

          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" variant="gradient" className="flex-1">
              {editingEmail ? "Update Schedule" : "Save Schedule"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EmailScheduleModal;
