import React from 'react';
import { Check, X, Minus, User, MessageSquare } from 'lucide-react';
import { cn } from '@/lib/utils';

type AttendanceStatus = 'present' | 'absent' | 'excused';

interface MemberAttendance {
  id: string;
  name: string;
  instrument: string;
  status: AttendanceStatus;
  notes?: string;
}

export function AttendanceTracker() {
  const [attendance, setAttendance] = React.useState<MemberAttendance[]>([
    { id: '1', name: 'Ana García', instrument: 'Voz / Soprano', status: 'present' },
    { id: '2', name: 'Luis Martínez', instrument: 'Guitarra Eléctrica', status: 'excused', notes: 'Viaje de trabajo' },
    { id: '3', name: 'Carlos Ruíz', instrument: 'Batería', status: 'present' },
    { id: '4', name: 'Elena Solís', instrument: 'Piano', status: 'absent' },
  ]);

  const updateStatus = (id: string, status: AttendanceStatus) => {
    setAttendance(prev => prev.map(m => m.id === id ? { ...m, status } : m));
  };

  return (
    <div className="bg-white border rounded-2xl shadow-soft overflow-hidden">
      <div className="p-6 border-b flex items-center justify-between bg-muted/10">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">asistencia de ensayo</h3>
          <p className="text-xs text-muted-foreground mt-0.5">22 Feb · Servicio Dominical</p>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-1.5">
            <div className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="text-[10px] font-bold text-muted-foreground uppercase">2 presentes</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-2 w-2 rounded-full bg-rose-500" />
            <span className="text-[10px] font-bold text-muted-foreground uppercase">1 ausente</span>
          </div>
        </div>
      </div>

      <div className="divide-y">
        {attendance.map((member) => (
          <div key={member.id} className="p-4 flex items-center justify-between hover:bg-muted/5 transition-colors">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
                <User className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold sentence-case">{member.name}</p>
                <p className="text-[10px] text-muted-foreground uppercase">{member.instrument}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex bg-muted/30 p-1 rounded-lg border">
                <button
                  onClick={() => updateStatus(member.id, 'present')}
                  className={cn(
                    "p-1.5 rounded-md transition-all",
                    member.status === 'present' ? "bg-white shadow-sm text-emerald-600" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <Check className="h-4 w-4" />
                </button>
                <button
                  onClick={() => updateStatus(member.id, 'excused')}
                  className={cn(
                    "p-1.5 rounded-md transition-all",
                    member.status === 'excused' ? "bg-white shadow-sm text-amber-600" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <Minus className="h-4 w-4" />
                </button>
                <button
                  onClick={() => updateStatus(member.id, 'absent')}
                  className={cn(
                    "p-1.5 rounded-md transition-all",
                    member.status === 'absent' ? "bg-white shadow-sm text-rose-600" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <button className="p-2 text-muted-foreground hover:text-primary transition-colors">
                <MessageSquare className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 bg-muted/10 border-t flex justify-end">
        <button className="text-xs font-bold text-primary uppercase hover:underline">ver historial completo</button>
      </div>
    </div>
  );
}
