import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useApiClient } from './useApiClient';
import { handleApiError } from './common';
import { ParticipantCreate } from './__generated';

// Hook for adding a participant to a trip
export const useAddParticipant = (tripId: string) => {
  const queryClient = useQueryClient();
  const apiClient = useApiClient();

  return useMutation({
    mutationKey: ['addParticipant', tripId],
    mutationFn: async (participant: ParticipantCreate) => {
      try {
        const response =
          await apiClient.participants.tripsTripIdParticipantsPost(
            tripId,
            participant,
          );
        return response.data;
      } catch (error) {
        throw new Error(handleApiError(error));
      }
    },
    onSuccess: () => {
      // Invalidate trip data to refresh participants
      queryClient.invalidateQueries({ queryKey: ['trip', tripId] });
      queryClient.invalidateQueries({ queryKey: ['trips'] });
    },
  });
};

// Hook for removing a participant from a trip
export const useRemoveParticipant = (tripId: string) => {
  const queryClient = useQueryClient();
  const apiClient = useApiClient();

  return useMutation({
    mutationKey: ['removeParticipant', tripId],
    mutationFn: async (participantId: string) => {
      try {
        await apiClient.participants.tripsTripIdParticipantsParticipantIdDelete(
          tripId,
          participantId,
        );
        return participantId;
      } catch (error) {
        throw new Error(handleApiError(error));
      }
    },
    onSuccess: () => {
      // Invalidate trip data to refresh participants
      queryClient.invalidateQueries({ queryKey: ['trip', tripId] });
      queryClient.invalidateQueries({ queryKey: ['trips'] });
    },
  });
};
