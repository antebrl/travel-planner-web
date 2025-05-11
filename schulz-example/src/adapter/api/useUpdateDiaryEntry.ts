import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Entry } from "@/pages/home/CreateDiaryEntryModal.tsx";
import { useApiClient } from "@/adapter/api/useApiClient.ts";
import {
  DIARY_ENTRIES_QUERY_KEY,
} from "@/adapter/api/useDiaryEntries.ts";

export type UseUpdateDiaryEntry = Entry & {id:string};

export const useUpdateDiaryEntry = () => {
  const queryClient = useQueryClient();
  const apiClient = useApiClient();
  return useMutation<void, unknown, UseUpdateDiaryEntry>({
    mutationKey: ["updateDiaryEntry"],
    mutationFn: async ({ content, title,id}) => {
       await apiClient.putDiaryEntriesId(id, { content, title });
      // return mapDiaryEntry(data.data);
    },
    onSettled: async () => {
      await queryClient.invalidateQueries({
        queryKey: DIARY_ENTRIES_QUERY_KEY(),
      });
    },
  });
};
