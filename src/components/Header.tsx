import { Calendar, Mail } from "lucide-react";

const Header = () => {
  return (
    <header className="mb-8 animate-fade-in">
      <div className="flex items-center gap-3 mb-2">
        <div className="flex items-center justify-center w-12 h-12 rounded-xl gradient-primary shadow-glow">
          <div className="flex gap-0.5">
            <Mail className="w-5 h-5 text-primary-foreground" />
            <Calendar className="w-5 h-5 text-primary-foreground" />
          </div>
        </div>
        <div>
          <h1 className="text-3xl font-bold font-display text-foreground tracking-tight">
            Email & Task Scheduler
          </h1>
          <p className="text-muted-foreground">
            Automate reminders and manage tasks easily
          </p>
        </div>
      </div>
    </header>
  );
};

export default Header;
