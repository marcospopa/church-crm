import React from 'react';
import { Link } from '@tanstack/react-router';
import {
  LayoutDashboard,
  Music2,
  Library,
  ListMusic,
  Calendar,
  Mic2,
  Users,
  CalendarRange,
  FileText,
  BarChart3,
  Settings
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { name: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
  { name: 'Canciones', icon: Music2, href: '/songs' },
  { name: 'Repertorio', icon: Library, href: '/repertoire' },
  { name: 'Setlists', icon: ListMusic, href: '/setlists' },
  { name: 'Eventos', icon: Calendar, href: '/events' },
  { name: 'Ensayos', icon: Mic2, href: '/rehearsals' },
  { name: 'Equipo', icon: Users, href: '/team' },
  { name: 'Asignaciones', icon: CalendarRange, href: '/assignments' },
  { name: 'Recursos', icon: FileText, href: '/resources' },
  { name: 'Reportes', icon: BarChart3, href: '/reports' },
  { name: 'Configuración', icon: Settings, href: '/settings' },
];

export function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 hidden h-screen w-64 border-r bg-white lg:flex flex-col">
      <div className="flex h-16 items-center px-6 border-b">
        <span className="text-xl font-bold text-primary tracking-tight">worship manager</span>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {navItems.map((item) => (
          <Link
            key={item.href}
            to={item.href}
            activeProps={{ className: 'bg-primary/5 text-primary' }}
            className={cn(
              "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-muted group",
              "text-muted-foreground hover:text-foreground"
            )}
          >
            <item.icon className="h-4 w-4" />
            <span className="sentence-case">{item.name}</span>
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t">
        <div className="flex items-center gap-3 px-3 py-2 rounded-md bg-muted/50">
          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
            AD
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-sm font-semibold truncate">admin user</span>
            <span className="text-xs text-muted-foreground truncate">admin@iglesia.local</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
