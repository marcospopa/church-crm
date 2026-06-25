import React from 'react';
import { User, AlertTriangle, CheckCircle2, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

export function AssignmentGrid() {
  const roles = ['Voz 1', 'Voz 2', 'Piano', 'Guitarra', 'Bajo', 'Batería'];
  const events = [
    { id: '1', date: '24 Feb', title: 'Servicio Dominical' },
    { id: '2', date: '27 Feb', title: 'Noche de Oración' },
    { id: '3', date: '03 Mar', title: 'Servicio Dominical' },
  ];

  const assignments: Record<string, Record<string, any>> = {
    '1': { 'Voz 1': { name: 'Ana G.', status: 'confirmed' }, 'Piano': { name: 'Elena S.', status: 'pending' } },
    '2': { 'Voz 1': { name: 'Luis M.', status: 'confirmed' }, 'Guitarra': { name: 'Luis M.', status: 'confirmed', conflict: true } },
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight sentence-case">asignaciones del equipo</h2>
        <p className="text-muted-foreground sentence-case">gestiona quién toca qué y cuándo</p>
      </div>

      <div className="bg-white border rounded-xl shadow-sm overflow-hidden overflow-x-auto">
        <table className="w-full text-sm text-left border-collapse">
          <thead>
            <tr className="bg-muted/30 border-b">
              <th className="p-4 font-bold text-muted-foreground uppercase text-[10px] tracking-widest border-r min-w-[200px]">evento / fecha</th>
              {roles.map(role => (
                <th key={role} className="p-4 font-bold text-muted-foreground uppercase text-[10px] tracking-widest text-center min-w-[150px]">{role}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y">
            {events.map(event => (
              <tr key={event.id} className="hover:bg-muted/5 transition-colors">
                <td className="p-4 border-r">
                   <p className="font-bold sentence-case">{event.title}</p>
                   <p className="text-[10px] text-muted-foreground font-mono">{event.date}</p>
                </td>
                {roles.map(role => {
                  const assignment = assignments[event.id]?.[role];
                  return (
                    <td key={role} className="p-2">
                      {assignment ? (
                        <div className={cn(
                          "group relative p-2 rounded-lg border transition-all cursor-pointer",
                          assignment.conflict ? "bg-rose-50 border-rose-200" : "bg-white border-border hover:border-primary/30"
                        )}>
                          <div className="flex items-center gap-2">
                            <div className="h-6 w-6 rounded-full bg-muted flex items-center justify-center shrink-0">
                               <User className="h-3 w-3 text-muted-foreground" />
                            </div>
                            <span className="text-xs font-semibold truncate">{assignment.name}</span>
                          </div>
                          <div className="mt-2 flex items-center justify-between">
                             {assignment.status === 'confirmed' ? (
                               <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                             ) : (
                               <Clock className="h-3 w-3 text-amber-500" />
                             )}
                             {assignment.conflict && (
                               <AlertTriangle className="h-3 w-3 text-rose-500 animate-pulse" />
                             )}
                          </div>
                        </div>
                      ) : (
                        <button className="w-full h-12 border border-dashed rounded-lg flex items-center justify-center text-muted-foreground hover:bg-muted/50 hover:border-muted transition-all">
                           <PlusIcon className="h-4 w-4" />
                        </button>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function PlusIcon({ className }: { className?: string }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>;
}
