import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Time } from '../backend';

export function useBlockTimeSlot() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (timeSlot: Time) => {
      if (!actor) throw new Error('Actor not available');
      return actor.blockTimeSlot(timeSlot);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['allAppointments'] });
      queryClient.invalidateQueries({ queryKey: ['availableSlots'] });
    },
  });
}
