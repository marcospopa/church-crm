import React from 'react';
import { Mail, Phone, Calendar, Shield, Music, Edit2, User } from 'lucide-react';
import { cn } from '@/lib/utils';

export function MemberProfile() {
  const member = {
    name: 'Ana García',
    role: 'Líder de Alabanza',
    instrument: 'Voz / Soprano',
    email: 'ana.garcia@iglesia.local',
    phone: '+1 234 567 890',
    availability: 'Sábados y Domingos',
    since: 'Enero 2022',
    level: 'Avanzado',
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white border rounded-2xl p-8 shadow-soft flex flex-col md:flex-row gap-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 h-32 w-32 bg-primary/5 rounded-bl-full -mr-8 -mt-8" />

        <div className="h-32 w-32 rounded-2xl bg-muted flex items-center justify-center border shadow-inner shrink-0">
          <User className="h-16 w-16 text-muted-foreground" />
        </div>

        <div className="flex-1 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight sentence-case">{member.name}</h2>
              <p className="text-primary font-semibold text-sm uppercase tracking-wider">{member.role}</p>
            </div>
            <button className="h-10 px-4 border rounded-lg flex items-center gap-2 text-sm font-semibold hover:bg-muted transition-colors w-fit">
              <Edit2 className="h-4 w-4" /> editar perfil
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-8">
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <Mail className="h-4 w-4" /> {member.email}
            </div>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <Phone className="h-4 w-4" /> {member.phone}
            </div>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" /> miembro desde {member.since}
            </div>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <Shield className="h-4 w-4" /> nivel {member.level}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white border rounded-2xl p-6 shadow-soft space-y-4">
          <h3 className="text-sm font-bold uppercase text-muted-foreground flex items-center gap-2">
            <Music className="h-4 w-4" /> instrumentos
          </h3>
          <div className="flex flex-wrap gap-2">
             <span className="px-3 py-1 bg-muted rounded-lg text-xs font-medium">Voz (Soprano)</span>
             <span className="px-3 py-1 bg-muted rounded-lg text-xs font-medium">Piano básico</span>
          </div>
        </div>

        <div className="md:col-span-2 bg-white border rounded-2xl p-6 shadow-soft space-y-4">
          <h3 className="text-sm font-bold uppercase text-muted-foreground flex items-center gap-2">
            <Calendar className="h-4 w-4" /> disponibilidad semanal
          </h3>
          <div className="grid grid-cols-7 gap-2">
            {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((day, i) => (
              <div key={i} className={cn(
                "h-12 flex flex-col items-center justify-center rounded-xl border text-[10px] font-bold transition-colors",
                i >= 5 ? "bg-primary/5 border-primary/20 text-primary" : "bg-muted/30 border-transparent text-muted-foreground"
              )}>
                <span>{day}</span>
                <div className={cn("h-1.5 w-1.5 rounded-full mt-1", i >= 5 ? "bg-primary" : "bg-muted")} />
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground italic">Disponible para servicios de fin de semana y ensayos jueves noche.</p>
        </div>
      </div>
    </div>
  );
}
