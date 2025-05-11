import { BaseLayout } from "@/components/BaseLayout.tsx";
import { DiaryEntryTable } from "@/pages/home/DiaryEntryTable.tsx";
import {
  AppDiaryEntry,
  useDiaryEntries
} from "@/adapter/api/useDiaryEntries.ts";
import { useState } from "react";
import { Button } from "@/components/ui/button.tsx";
import {
  CreateDiaryEntryModal,
  Entry,
} from "@/pages/home/CreateDiaryEntryModal.tsx";
import { useCreateDiaryEntry } from "@/adapter/api/useCreateDiaryEntry.ts";
import { useUpdateDiaryEntry } from "@/adapter/api/useUpdateDiaryEntry.ts";

export const HomePage = () => {
  const { data: diaryEntries } = useDiaryEntries();
  const { mutate:onCreateDiaryEntryMutation } = useCreateDiaryEntry();
  const { mutate:onUpdateDiaryEntryMutation } = useUpdateDiaryEntry();
  const [isOpen, setIsOpen] = useState(false);
  const [entryToBeUpdated, setEntryToBeUpdated] = useState<AppDiaryEntry | null>(
    null
  );
  const onOpen = () => {
    setIsOpen(true);
  };
  const onClose = () => {
    setIsOpen(false);
  };
  const onClickUpdateEntry = (diaryEntry: AppDiaryEntry) => {
    setEntryToBeUpdated(diaryEntry);
    setIsOpen(true);
  }

  const onCreateDiaryEntry = async ({ content, title }: Entry) => {
    onCreateDiaryEntryMutation(
      { content, title },
      {
        onSuccess: () => {
          setIsOpen(false);
        },
      },
    );
  };

  const onUpdateDiaryEntry = async ({ content, title }: Entry) => {
    onUpdateDiaryEntryMutation(
      // @ts-expect-error nein
      { content, title,id:entryToBeUpdated?.id },
      {
        onSuccess: () => {
          setIsOpen(false);
        },
      },
    );
  };
  const onSubmitDiaryEntryModal = async (entry:Entry)=>{
    if(!entryToBeUpdated){
      await onCreateDiaryEntry(entry)
    }else{
      await onUpdateDiaryEntry(entry)
    }
  }

  return (
    <BaseLayout>
      <div>
        <Button onClick={() => onOpen()}>Tagebucheintrag erstellen</Button>
        {isOpen && <CreateDiaryEntryModal
          initialValues={entryToBeUpdated}
          isOpen={isOpen}
          onClose={onClose}
          onSubmit={onSubmitDiaryEntryModal}
        />}
        {!diaryEntries ? (
          <div>isLoading</div>
        ) : (
          <DiaryEntryTable
            data={diaryEntries!}
            onClickDeleteEntry={() => {}}
            onClickUpdateEntry={onClickUpdateEntry}
          />
        )}
      </div>
    </BaseLayout>
  );
};
