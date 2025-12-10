import { Edit2, Trash2, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ScheduledEmail } from "@/types";

interface EmailTableProps {
  emails: ScheduledEmail[];
  onEdit: (email: ScheduledEmail) => void;
  onDelete: (id: string) => void;
}

const EmailTable = ({ emails, onEdit, onDelete }: EmailTableProps) => {
  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatTime = (timeStr: string) => {
    const [hours, minutes] = timeStr.split(":");
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? "PM" : "AM";
    const hour12 = hour % 12 || 12;
    return `${hour12}:${minutes} ${ampm}`;
  };

  const getStatusClasses = (status: string) => {
    switch (status.toLowerCase()) {
      case "sent":
        return "bg-green-100 text-green-800 border-green-200"; // Green for sent
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"; // Yellow for pending
      case "failed":
        return "bg-red-100 text-red-800 border-red-200"; // Red for failed
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"; // Default for unknown status
    }
  };

  if (emails.length === 0) {
    return (
      <div className="bg-card rounded-xl border border-border p-8 text-center animate-fade-in">
        <div className="flex justify-center mb-4">
          <div className="p-4 rounded-full bg-muted">
            <Mail className="w-8 h-8 text-muted-foreground" />
          </div>
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">No Scheduled Emails</h3>
        <p className="text-muted-foreground">
          Click "Create New Email Schedule" to get started
        </p>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden shadow-card animate-slide-up">
      <div className="p-4 border-b border-border flex items-center gap-2">
        <div className="p-2 rounded-lg gradient-primary">
          <Mail className="w-4 h-4 text-primary-foreground" />
        </div>
        <h2 className="text-lg font-semibold font-display">Scheduled Emails</h2>
        <Badge variant="secondary" className="ml-auto">
          {emails.length} {emails.length === 1 ? "email" : "emails"}
        </Badge>
      </div>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead>Subject</TableHead>
              <TableHead>Recipient</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Scheduled Date</TableHead>
              <TableHead>Scheduled Time</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {emails.map((email) => (
              <TableRow key={email.id} className="hover:bg-muted/30 transition-colors">
                <TableCell className="font-medium">{email.subject}</TableCell>
                <TableCell className="text-muted-foreground">{email.recipient}</TableCell>
                <TableCell>
                  <Badge variant="outline">{email.category}</Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    {formatDate(email.scheduledDate)}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    {formatTime(email.scheduledTime)}
                  </div>
                </TableCell>
                <TableCell>
                  <Badge
                    variant="secondary"
                    className={getStatusClasses(email.status)} // Dynamically apply classes
                  >
                    {email.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onEdit(email)}
                      className="hover:bg-primary/10 hover:text-primary"
                    >
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onDelete(email.id)}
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

export default EmailTable;