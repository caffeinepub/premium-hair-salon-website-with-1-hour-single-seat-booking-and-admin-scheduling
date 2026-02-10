import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Time } from '../backend';

export function useGetAvailableSlots(date: bigint | null) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Time[]>({
    queryKey: ['availableSlots', date?.toString()],
    queryFn: async () => {
      if (!actor || date === null) return [];
      return actor.getAvailableSlots(date);
    },
    enabled: !!actor && !actorFetching && date !== null,
    staleTime: 30 * 1000, // 30 seconds
  });
}
