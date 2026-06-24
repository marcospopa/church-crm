import React from 'react';
import { Search, Bell, Command, Home, Calendar, Music } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { cn } from '@/lib/utils';

export function Header() {
  return (
    <header className="fixed top-0 right-0 left-0 lg:left-64 h-16 border-b bg-white/80 backdrop-blur-md z-30 px-4 flex items-center justify-between">
      <div className="flex-1 max-w-xl">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <input
            type="text"
            placeholder="Search anything..."
            className="w-full bg-muted/50 border-transparent focus:bg-white focus:border-primary/20 h-10 rounded-lg pl-10 pr-12 text-sm transition-all outline-none"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 px-1.5 py-0.5 rounded border bg-white text-[10px] text-muted-foreground font-mono">
            <Command className="h-2.5 w-2.5" /> K
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative p-2 rounded-full hover:bg-muted transition-colors">
          <Bell className="h-5 w-5 text-muted-foreground" />
          <span className="absolute top-2 right-2 h-2 w-2 bg-primary rounded-full border-2 border-white"></span>
        </button>
      </div>
    </header>
  );
}

export function BottomNav() {
  const navItems = [
    { icon: Home, label: 'inicio', href: '/dashboard' },
    { icon: Music, label: 'canciones', href: '/songs' },
    { icon: Calendar, label: 'agenda', href: '/events' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 bg-white border-t lg:hidden flex items-center justify-around px-4 z-50">
      {navItems.map((item) => (
        <Link
          key={item.href}
          to={item.href}
          activeProps={{ className: 'text-primary' }}
          className="flex flex-col items-center gap-1 p-2 text-muted-foreground"
        >
          <item.icon className="h-5 w-5" />
          <span className="text-[10px] font-medium sentence-case">{item.label}</span>
        </Link>
      ))}
    </nav>
  );
}
