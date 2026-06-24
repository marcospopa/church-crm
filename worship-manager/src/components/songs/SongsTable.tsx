import React from 'react';
import { useSongs, Song } from '@/hooks/useSongs';
import { Search, Filter, MoreVertical, Plus, ExternalLink } from 'lucide-react';
import { useSearch } from '@tanstack/react-router';
import { cn } from '@/lib/utils';

export function SongsTable() {
  const { songs, isLoading } = useSongs();
  // Using search params for deep-linking
  const searchParams = useSearch({ from: '/songs' }) as { q?: string };
  const query = searchParams.q || '';

  const filteredSongs = (songs || []).filter(song =>
    song.title.toLowerCase().includes(query.toLowerCase()) ||
    song.artist?.toLowerCase().includes(query.toLowerCase())
  );

  if (isLoading) return <div className="p-8 text-center text-muted-foreground sentence-case">loading songs...</div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight sentence-case">biblioteca de canciones</h2>
          <p className="text-muted-foreground sentence-case">gestiona el repertorio musical</p>
        </div>
        <button className="h-10 px-4 bg-primary text-white rounded-lg flex items-center gap-2 text-sm font-semibold hover:opacity-90 transition-opacity shrink-0">
          <Plus className="h-4 w-4" /> nueva canción
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[300px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Buscar por título, artista o letra..."
            defaultValue={query}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                // Logic to update URL search params would go here
              }
            }}
            className="w-full h-10 pl-10 pr-4 bg-white border rounded-lg text-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>
      </div>

      <div className="bg-white border rounded-xl overflow-hidden shadow-sm overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-muted/30 border-b text-muted-foreground font-medium">
            <tr>
              <th className="px-6 py-3 font-semibold sentence-case">título</th>
              <th className="px-6 py-3 font-semibold sentence-case text-center">tonalidad</th>
              <th className="px-6 py-3 font-semibold text-right">acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {filteredSongs.length > 0 ? filteredSongs.map((song) => (
              <tr key={song.id} className="hover:bg-muted/20 transition-colors group">
                <td className="px-6 py-3 font-semibold text-foreground sentence-case">{song.title}</td>
                <td className="px-6 py-3 text-center">
                  <span className="font-mono bg-muted px-2 py-0.5 rounded text-xs">{song.original_key || '—'}</span>
                </td>
                <td className="px-6 py-3 text-right">
                  <MoreVertical className="h-4 w-4 text-muted-foreground ml-auto" />
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan={3} className="px-6 py-12 text-center text-muted-foreground sentence-case italic">
                  no se encontraron canciones
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
