import React from 'react';
import { Download, BarChart2, PieChart, Users, Music } from 'lucide-react';

export function Reports() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight sentence-case">reportes y analíticas</h2>
          <p className="text-muted-foreground sentence-case">visualiza el rendimiento del ministerio</p>
        </div>
        <button className="h-10 px-4 border rounded-lg flex items-center gap-2 text-sm font-semibold hover:bg-muted transition-colors">
          <Download className="h-4 w-4" /> exportar todo (CSV)
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white border rounded-2xl p-6 shadow-soft space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold uppercase text-muted-foreground flex items-center gap-2">
              <Music className="h-4 w-4" /> canciones más tocadas
            </h3>
          </div>
          <div className="space-y-4">
             {[
               { name: 'Digno es el Cordero', count: 12, trend: '+2' },
               { name: 'Mil Razones', count: 10, trend: '0' },
               { name: 'Cuan Grande es Él', count: 8, trend: '+1' },
               { name: 'Rey de Reyes', count: 7, trend: '-2' },
             ].map((s, i) => (
               <div key={i} className="flex items-center gap-4">
                  <div className="text-xs font-mono text-muted-foreground w-4">{i+1}</div>
                  <div className="flex-1 space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span>{s.name}</span>
                      <span>{s.count} veces</span>
                    </div>
                    <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                       <div className="h-full bg-primary rounded-full" style={{ width: `${(s.count / 12) * 100}%` }} />
                    </div>
                  </div>
               </div>
             ))}
          </div>
        </div>

        <div className="bg-white border rounded-2xl p-6 shadow-soft space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold uppercase text-muted-foreground flex items-center gap-2">
              <Users className="h-4 w-4" /> participación del equipo
            </h3>
          </div>
          <div className="h-48 flex items-center justify-center">
             <div className="relative h-32 w-32 rounded-full border-8 border-primary/10 flex items-center justify-center">
                <div className="absolute inset-0 border-8 border-primary rounded-full border-t-transparent -rotate-45" />
                <span className="text-xl font-bold">85%</span>
             </div>
          </div>
          <p className="text-center text-xs text-muted-foreground italic">Asistencia promedio a ensayos este mes.</p>
        </div>
      </div>
    </div>
  );
}
