import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';

export interface Song {
  id: string;
  title: string;
  artist: string;
  original_key: string;
  bpm: number;
  time_signature: string;
  duration: string;
  language: string;
  lyrics: string;
  chords: string;
  youtube_url: string;
  spotify_url: string;
  is_active: boolean;
  category_id: number;
  season_id: number;
  created_at: string;
}

export function useSongs() {
  const queryClient = useQueryClient();

  const songsQuery = useQuery({
    queryKey: ['songs'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('songs')
        .select('*, categories(name), liturgical_seasons(name)')
        .order('title');
      if (error) throw error;
      return data;
    },
  });

  const updateSongMutation = useMutation({
    mutationFn: async (song: Partial<Song> & { id: string }) => {
      const { data, error } = await supabase
        .from('songs')
        .update(song)
        .eq('id', song.id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['songs'] });
    },
  });

  return {
    songs: songsQuery.data || [],
    isLoading: songsQuery.isLoading,
    updateSong: updateSongMutation.mutate,
  };
}
