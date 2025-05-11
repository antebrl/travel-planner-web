import { useQuery } from "@tanstack/react-query";
import { useApiClient } from "@/adapter/api/useApiClient.ts";
import { DiaryEntry } from "@/adapter/api/__generated";

export const DIARY_ENTRIES_QUERY_KEY = ()=>["diaryEntries"]

export type AppDiaryEntry = Omit<DiaryEntry,'createdAt' | 'updatedAt'>& {
  createdAt: Date;
  updatedAt: Date;
}


export const useDiaryEntries = () => {
  const apiClient = useApiClient();
  return useQuery<unknown, unknown, AppDiaryEntry[]>({
    queryKey: DIARY_ENTRIES_QUERY_KEY(),
    queryFn: async () => {
      const res = await apiClient.getDiaryEntries();
      return res.data.map(mapDiaryEntry);
    },
  });
};

export const mapDiaryEntry= (diaryEntries: DiaryEntry): AppDiaryEntry => {
  return {
    ...diaryEntries,
    createdAt: new Date(diaryEntries.createdAt),
    updatedAt: new Date(diaryEntries.updatedAt),
  };
}
