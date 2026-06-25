import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';

export function useScheduling() {
  const assignmentsQuery = useQuery({
    queryKey: ['assignments'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('assignments')
        .select('*, profiles(full_name), events(*)');
      if (error) throw error;
      return data;
    },
  });

  const checkConflicts = (assignments: any[]) => {
    const conflicts: any[] = [];
    const memberEvents: Record<string, string[]> = {};

    assignments.forEach(a => {
      if (!memberEvents[a.profile_id]) memberEvents[a.profile_id] = [];

      // Basic conflict: same member in different events at potentially overlapping times
      // For this simplified logic, we just check if they are assigned to more than one event on the same day
      const eventDate = new Date(a.events.start_time).toDateString();
      if (memberEvents[a.profile_id].includes(eventDate)) {
        conflicts.push(a.id);
      }
      memberEvents[a.profile_id].push(eventDate);
    });

    return conflicts;
  };

  return {
    assignments: assignmentsQuery.data || [],
    isLoading: assignmentsQuery.isLoading,
    conflicts: assignmentsQuery.data ? checkConflicts(assignmentsQuery.data) : [],
  };
}
