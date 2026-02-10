import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Time } from '../backend';

interface CreateAppointmentParams {
  timeSlot: Time;
  serviceId: bigint;
  customerName: string;
  contactInfo: string;
}

export function useCreateAppointment() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: CreateAppointmentParams) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createAppointment(
        params.timeSlot,
        params.serviceId,
        params.customerName,
        params.contactInfo
      );
    },
    onSuccess: (_, variables) => {
      // Invalidate availability for the booked date
      const date = BigInt(Math.floor(Number(variables.timeSlot) / 86_400_000_000_000));
      queryClient.invalidateQueries({ queryKey: ['availableSlots', date.toString()] });
    },
  });
}
