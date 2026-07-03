import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, 
  User, 
  Briefcase, 
  GraduationCap, 
  MessageSquare, 
  Code2, 
  Users, 
  Building2,
  Calendar,
  History
} from 'lucide-react';

interface SidebarLink {
  label: string;
  path: string;
  icon: React.ReactNode;
}

export const Sidebar: React.FC = () => {
  const { user } = useAuth();
  
  if (!user) return null;

  const role = user.roles[0];

  const getLinks = (): SidebarLink[] => {
    switch (role) {
      case 'ROLE_STUDENT':
        return [
          { label: 'Dashboard', path: '/student/dashboard', icon: <LayoutDashboard className="h-5 w-5" /> },
          { label: 'Academic Profile', path: '/student/profile', icon: <User className="h-5 w-5" /> },
          { label: 'Placement Drives', path: '/student/drives', icon: <Briefcase className="h-5 w-5" /> },
          { label: 'Coding Practice', path: '/student/tests', icon: <Code2 className="h-5 w-5" /> },
          { label: 'AI Advisor', path: '/student/chatbot', icon: <MessageSquare className="h-5 w-5" /> },
        ];
      case 'ROLE_PLACEMENT_OFFER':
        return [
          { label: 'PO Dashboard', path: '/officer/dashboard', icon: <LayoutDashboard className="h-5 w-5" /> },
          { label: 'Recruitment Drives', path: '/officer/drives', icon: <Building2 className="h-5 w-5" /> },
          { label: 'Student Directory', path: '/officer/students', icon: <Users className="h-5 w-5" /> },
        ];
      case 'ROLE_HR':
      case 'ROLE_COMPANY':
        return [
          { label: 'Company Hub', path: '/company/dashboard', icon: <LayoutDashboard className="h-5 w-5" /> },
          { label: 'Job Openings', path: '/company/openings', icon: <Briefcase className="h-5 w-5" /> },
          { label: 'Interviews Panel', path: '/company/interviews', icon: <Calendar className="h-5 w-5" /> },
        ];
      case 'ROLE_ADMIN':
        return [
          { label: 'System Admin', path: '/admin/dashboard', icon: <LayoutDashboard className="h-5 w-5" /> },
          { label: 'Audit Logs', path: '/admin/audits', icon: <History className="h-5 w-5" /> },
        ];
      default:
        return [
          { label: 'Dashboard', path: '/student/dashboard', icon: <LayoutDashboard className="h-5 w-5" /> }
        ];
    }
  };

  const links = getLinks();

  return (
    <aside className="w-64 border-r border-border bg-card text-card-foreground hidden md:flex flex-col h-[calc(100vh-4rem)] sticky top-16">
      <nav className="flex-1 space-y-1 px-4 py-6">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 ${
                isActive 
                  ? 'bg-primary/10 text-primary shadow-sm' 
                  : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
              }`
            }
          >
            {link.icon}
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};
