import { useApiClient } from '../../adapter/api/useApiClient.ts';
import { BaseLayout } from '../../layout/BaseLayout.tsx';
import { Box, Button, useDisclosure } from '@chakra-ui/react';
import { useCallback, useEffect, useState } from 'react';
import { DiaryEntry, PostDiaryEntriesRequest } from '../../adapter/api/__generated';
import { CreateDiaryEntryModal } from './components/CreateDiaryEntryModal.tsx';
import { DiaryEntryTable } from './components/DiaryEntryTable.tsx';

export const HomePage = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();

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
    console.log(data)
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
    null,
  );

  const onClickUpdateDiaryEntry = async (entry: DiaryEntry) => {
    // modal öffnen das schon die daten enthält
    // onSubmit methode implementieren
    // tabelle neuladen
    setEntryToBeUpdated(entry);
    onOpen();
  };

  const onUpdateDiaryEntry = async (entry: PostDiaryEntriesRequest) => {
    // @ts-expect-error todo
   await client.putDiaryEntriesId(entryToBeUpdated?.id, entry);

    await onLoadData();
    onClose();
    setEntryToBeUpdated(null);
  };

  return (
    <BaseLayout>
      <Box>
        <Button
          variant={'solid'}
          colorScheme={'blue'}
          onClick={() => {
            onOpen();
          }}
        >
          Neuen Tagebucheintrag erstellen
        </Button>
        <CreateDiaryEntryModal
          initialValues={entryToBeUpdated}
          isOpen={isOpen}
          onClose={onClose}
          onSubmit={(updatedEntry) => {
            const updatedTags =
              updatedEntry.tags?.map((tag) => {
                return { id: tag.id ?? undefined, name: tag.label};
              }) ?? [];
            if (entryToBeUpdated) {
              onUpdateDiaryEntry({ ...updatedEntry, tags: updatedTags });
            } else {
              onCreateEntry({ ...updatedEntry, tags: updatedTags });
            }
          }}
        />
        <DiaryEntryTable
          data={entries}
          onClickDeleteEntry={onDeleteDiaryEntry}
          onClickUpdateEntry={onClickUpdateDiaryEntry}
        />
      </Box>
    </BaseLayout>
  );
};
