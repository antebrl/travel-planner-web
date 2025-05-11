import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Entry } from "@/pages/home/CreateDiaryEntryModal.tsx";
import { useApiClient } from "@/adapter/api/useApiClient.ts";
import {
  AppDiaryEntry,
  DIARY_ENTRIES_QUERY_KEY,
  mapDiaryEntry,
} from "@/adapter/api/useDiaryEntries.ts";

export const useCreateDiaryEntry = () => {
  const queryClient = useQueryClient();
  const apiClient = useApiClient();
  return useMutation<AppDiaryEntry, unknown, Entry>({
    mutationKey: ["createDiaryEntry"],
    mutationFn: async ({ content, title }) => {
      const data = await apiClient.postDiaryEntries({ content, title });
      return mapDiaryEntry(data.data);
    },
    onSettled: async () => {
      await queryClient.invalidateQueries({
        queryKey: DIARY_ENTRIES_QUERY_KEY(),
      });
    },
  });
};
