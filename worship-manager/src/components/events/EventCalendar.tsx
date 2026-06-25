import React from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

export function EventCalendar() {
  const days = Array.from({ length: 35 }, (_, i) => i - 3); // Simple mock calendar
  const today = 18;

  const events = [
    { day: 10, title: 'Ensayo General', type: 'rehearsal' },
    { day: 11, title: 'Servicio Dominical', type: 'service' },
    { day: 17, title: 'Ensayo Voces', type: 'rehearsal' },
    { day: 18, title: 'Servicio Dominical', type: 'service' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold tracking-tight sentence-case">calendario de eventos</h2>
        <button className="h-10 px-4 bg-primary text-white rounded-lg flex items-center gap-2 text-sm font-semibold">
          <Plus className="h-4 w-4" /> nuevo evento
        </button>
      </div>

      <div className="bg-white border rounded-xl overflow-hidden shadow-sm">
        <div className="grid grid-cols-7 bg-muted/30 border-b text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
          {['dom', 'lun', 'mar', 'mie', 'jue', 'vie', 'sab'].map(d => (
            <div key={d} className="px-4 py-3 text-center border-r last:border-r-0">{d}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 divide-x divide-y border-l">
          {days.map((day, i) => {
            const isToday = day === today;
            const dayEvents = events.filter(e => e.day === day);
            return (
              <div key={i} className={cn(
                "min-h-[100px] p-2 transition-colors hover:bg-muted/5 group relative",
                (day <= 0 || day > 29) && "bg-muted/10 text-muted-foreground/30"
              )}>
                <span className={cn(
                  "inline-flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-mono",
                  isToday ? "bg-primary text-white font-bold" : "text-muted-foreground"
                )}>
                  {day > 0 && day <= 29 ? day : ''}
                </span>
                <div className="mt-1 space-y-1">
                  {dayEvents.map((event, ei) => (
                    <div key={ei} className={cn(
                      "px-1.5 py-0.5 rounded-[4px] text-[9px] font-medium truncate border",
                      event.type === 'service' ? "bg-primary/5 text-primary border-primary/10" : "bg-emerald-50 text-emerald-600 border-emerald-100"
                    )}>
                      {event.title}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
