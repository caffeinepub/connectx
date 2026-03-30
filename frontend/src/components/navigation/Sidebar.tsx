import { Link, useLocation } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { 
  MessageSquare, 
  Lightbulb, 
  Users, 
  Circle as CircleIcon, 
  Building2, 
  Sparkles, 
  User,
  Menu,
  X
} from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: Sparkles },
  { path: '/dashboard/anonymous-chat', label: 'Anonymous Chat', icon: MessageSquare },
  { path: '/dashboard/startup-ideas', label: 'Startup Ideas Hub', icon: Lightbulb },
  { path: '/dashboard/talent-search', label: 'Talent Search', icon: Users },
  { path: '/dashboard/project-circles', label: 'Project Circles', icon: CircleIcon },
  { path: '/dashboard/club-collaboration', label: 'Club Collaboration', icon: Building2 },
  { path: '/dashboard/ai-suggestions', label: 'AI Suggestions', icon: Sparkles },
  { path: '/dashboard/profile', label: 'Profile', icon: User },
];

function SidebarContent() {
  const location = useLocation();

  return (
    <div className="flex flex-col h-full">
      <div className="p-6 border-b border-border/50">
        <Link to="/" className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
            <span className="text-white font-bold text-lg">C</span>
          </div>
          <span className="text-xl font-bold text-gradient">ConnectX</span>
        </Link>
      </div>

      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link key={item.path} to={item.path}>
              <Button
                variant={isActive ? 'default' : 'ghost'}
                className={`w-full justify-start ${
                  isActive ? 'gradient-primary text-white' : ''
                }`}
              >
                <Icon className="w-4 h-4 mr-3" />
                {item.label}
              </Button>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Mobile Sidebar */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button size="icon" className="glass-card">
              <Menu className="w-5 h-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-64 p-0">
            <SidebarContent />
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block fixed left-0 top-0 h-screen w-64 glass-card border-r border-border/50">
        <SidebarContent />
      </aside>
    </>
  );
}
