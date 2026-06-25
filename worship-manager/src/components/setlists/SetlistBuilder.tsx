import React from 'react';
import { GripVertical, X, Music, Play, User } from 'lucide-react';

interface SetlistSong {
  id: string;
  song_id: string;
  title: string;
  key: string;
  bpm: number;
  vocal_leader?: string;
}

export function SetlistBuilder() {
  const [songs, setSongs] = React.useState<SetlistSong[]>([
    { id: '1', song_id: 's1', title: 'Digno es el Cordero', key: 'G', bpm: 72, vocal_leader: 'Ana G.' },
    { id: '2', song_id: 's2', title: 'Cuan Grande es Él', key: 'A', bpm: 68, vocal_leader: 'Luis M.' },
    { id: '3', song_id: 's3', title: 'Mil Razones', key: 'E', bpm: 105, vocal_leader: 'Ana G.' },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight sentence-case">constructor de setlist</h2>
          <p className="text-muted-foreground sentence-case">organiza el orden y las transiciones</p>
        </div>
        <button className="h-10 px-4 bg-primary text-white rounded-lg flex items-center gap-2 text-sm font-semibold">
          <Play className="h-4 w-4" /> modo presentación
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white border rounded-xl overflow-hidden shadow-sm">
            <div className="p-4 border-b bg-muted/20 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">orden de canciones</span>
              <span className="text-xs font-medium text-muted-foreground">3 canciones · 18:45 total</span>
            </div>

            <div className="divide-y">
              {songs.map((song, index) => (
                <div key={song.id} className="flex items-center gap-4 p-4 hover:bg-muted/10 transition-colors">
                  <div className="cursor-grab active:cursor-grabbing text-muted-foreground hover:text-foreground">
                    <GripVertical className="h-4 w-4" />
                  </div>
                  <div className="h-8 w-8 rounded bg-muted flex items-center justify-center font-mono text-xs font-bold">
                    {index + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold sentence-case">{song.title}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="flex items-center gap-1 text-[10px] text-muted-foreground font-mono">
                         {song.key} · {song.bpm} BPM
                      </span>
                      <span className="flex items-center gap-1 text-[10px] text-primary bg-primary/5 px-1.5 py-0.5 rounded font-medium">
                         <User className="h-3 w-3" /> {song.vocal_leader}
                      </span>
                    </div>
                  </div>
                  <button className="p-1 rounded hover:bg-rose-50 text-muted-foreground hover:text-rose-600 transition-colors">
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
