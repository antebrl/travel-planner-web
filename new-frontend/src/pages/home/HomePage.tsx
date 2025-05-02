import { useApiClient } from "../../adapter/api/useApiClient";
import { BaseLayout } from "@/components/BaseLayout";
import { Button } from "@/components/ui/button";
import { useCallback, useEffect, useState } from "react";
import {
  DiaryEntry,
  PostDiaryEntriesRequest,
} from "../../adapter/api/__generated";
import { CreateDiaryEntryModal } from "./components/CreateDiaryEntryModal";
import { DiaryEntryTable } from "./components/DiaryEntryTable";

export const HomePage = () => {
  const [isOpen, setIsOpen] = useState(false);
  const onOpen = () => setIsOpen(true);
  const onClose = () => {
    setIsOpen(false);
    setEntryToBeUpdated(null);
  };

  const client = useApiClient();
  const [entries, setEntries] = useState<DiaryEntry[]>([]);
  const onLoadData = useCallback(async () => {
    const res = await client.getDiaryEntries();
    setEntries(res.data);
  }, [client]);

  useEffect(() => {
    onLoadData();
  }, [onLoadData]);

  const onCreateEntry = async (data: PostDiaryEntriesRequest) => {
    console.log(data);
    await client.postDiaryEntries(data);
    await onLoadData();
    onClose();
  };

  const onDeleteDiaryEntry = async (entry: DiaryEntry) => {
    await client.deleteDiaryEntriesId(entry.id);
    await onLoadData();
    setEntryToBeUpdated(null);
  };

  const [entryToBeUpdated, setEntryToBeUpdated] = useState<DiaryEntry | null>(
    null
  );

  const onClickUpdateDiaryEntry = (entry: DiaryEntry) => {
    setEntryToBeUpdated(entry);
    onOpen();
  };

  const onUpdateDiaryEntry = async (entry: PostDiaryEntriesRequest) => {
    if (entryToBeUpdated?.id) {
      await client.putDiaryEntriesId(entryToBeUpdated.id, entry);
      await onLoadData();
      onClose();
      setEntryToBeUpdated(null);
    }
  };

  return (
    <BaseLayout>
      <div className="space-y-4">
        <Button onClick={onOpen} className="mb-4">
          Neuen Tagebucheintrag erstellen
        </Button>
        {isOpen && (
          <CreateDiaryEntryModal
            initialValues={
              entryToBeUpdated
                ? {
                    title: entryToBeUpdated.title,
                    content: entryToBeUpdated.content,
                    tags:
                      entryToBeUpdated.diaryEntryToTags?.map((tag) => ({
                        id: tag.tag.id,
                        name: tag.tag.name || "",
                      })) || [],
                  }
                : null
            }
            isOpen={isOpen}
            onClose={onClose}
            onSubmit={(updatedEntry) => {
              const updatedTags = updatedEntry.tags.map((tag) => ({
                name: tag.name,
                id: tag.id,
              }));
              if (entryToBeUpdated) {
                onUpdateDiaryEntry({ ...updatedEntry, tags: updatedTags });
              } else {
                onCreateEntry({ ...updatedEntry, tags: updatedTags });
              }
            }}
          />
        )}
        <DiaryEntryTable
          data={entries}
          onClickDeleteEntry={onDeleteDiaryEntry}
          onClickUpdateEntry={onClickUpdateDiaryEntry}
        />
      </div>
    </BaseLayout>
  );
};
