import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Service } from '../backend';

export function useGetServices() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Service[]>({
    queryKey: ['services'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getServices();
    },
    enabled: !!actor && !actorFetching,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}
