import React from 'react';
import { Search, UserPlus, Filter, Mail, MoreVertical, Shield } from 'lucide-react';
import { cn } from '@/lib/utils';

export function TeamList() {
  const members = [
    { id: '1', name: 'Ana García', role: 'Líder / Voz', level: 'Avanzado', status: 'active', email: 'ana@iglesia.local' },
    { id: '2', name: 'Luis Martínez', role: 'Músico / Guitarra', level: 'Avanzado', status: 'active', email: 'luis@iglesia.local' },
    { id: '3', name: 'Carlos Ruíz', role: 'Músico / Batería', level: 'Intermedio', status: 'active', email: 'carlos@iglesia.local' },
    { id: '4', name: 'Elena Solís', role: 'Invitado / Piano', level: 'Avanzado', status: 'inactive', email: 'elena@iglesia.local' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight sentence-case">ministerio de alabanza</h2>
          <p className="text-muted-foreground sentence-case">gestiona los miembros y sus roles</p>
        </div>
        <button className="h-10 px-4 bg-primary text-white rounded-lg flex items-center gap-2 text-sm font-semibold hover:opacity-90 transition-opacity shrink-0">
          <UserPlus className="h-4 w-4" /> invitar miembro
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[300px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Buscar por nombre, instrumento o rol..."
            className="w-full h-10 pl-10 pr-4 bg-white border rounded-lg text-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>
        <div className="flex items-center gap-2 p-1 bg-muted/50 rounded-lg border border-dashed px-3 py-1.5 cursor-pointer hover:bg-muted transition-colors">
          <Filter className="h-3.5 w-3.5 text-muted-foreground" />
          <span className="text-xs font-medium text-muted-foreground">todos los instrumentos</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {members.map((member) => (
          <div key={member.id} className="bg-white border rounded-xl p-6 shadow-sm hover:shadow-md transition-all group relative overflow-hidden">
            <div className={cn(
              "absolute top-0 right-0 h-1 w-full",
              member.status === 'active' ? "bg-primary/20" : "bg-muted"
            )} />

            <div className="flex items-start justify-between mb-4">
              <div className="h-12 w-12 rounded-xl bg-muted flex items-center justify-center text-muted-foreground border">
                <Shield className="h-6 w-6" />
              </div>
              <button className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground transition-colors">
                <MoreVertical className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-1">
              <h3 className="font-bold sentence-case group-hover:text-primary transition-colors">{member.name}</h3>
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{member.role}</p>
            </div>

            <div className="mt-6 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <div className={cn("h-1.5 w-1.5 rounded-full", member.status === 'active' ? "bg-emerald-500" : "bg-muted")} />
                <span className="text-[10px] font-bold text-muted-foreground uppercase">{member.status}</span>
              </div>
              <span className="text-[10px] font-bold text-primary bg-primary/5 px-2 py-0.5 rounded uppercase">{member.level}</span>
            </div>

            <div className="mt-4 pt-4 border-t flex items-center gap-3">
              <button className="flex-1 h-9 rounded-lg bg-muted/50 hover:bg-muted text-muted-foreground text-xs font-medium transition-colors flex items-center justify-center gap-2">
                <Mail className="h-3.5 w-3.5" /> contactar
              </button>
              <button className="h-9 w-9 rounded-lg border hover:bg-muted flex items-center justify-center transition-colors">
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
