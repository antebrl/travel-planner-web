import { format } from "date-fns";
import { Pencil, Trash2 } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { AppDiaryEntry } from "@/adapter/api/useDiaryEntries.ts";

export const DiaryEntryTable = ({
  data,
  onClickDeleteEntry,
  onClickUpdateEntry,
}: {
  data: AppDiaryEntry[];
  onClickDeleteEntry: (diaryEntry: AppDiaryEntry) => void;
  onClickUpdateEntry: (diaryEntry: AppDiaryEntry) => void;
}) => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Titel</TableHead>
          <TableHead>Inhalt</TableHead>
          <TableHead>Tags</TableHead>
          <TableHead>Erstelldatum</TableHead>
          <TableHead>Aktionen</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((entry) => {
          return (
            <TableRow key={entry.id}>
              <TableCell>{entry.title}</TableCell>
              <TableCell>{entry.content}</TableCell>
              <TableCell>
                <div className="flex flex-wrap gap-1">
                  {entry.diaryEntryToTags?.map((tag) => (
                    <span
                      key={tag.tag.id}
                      className="inline-flex items-center rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-800"
                    >
                      {tag.tag.name}
                    </span>
                  ))}
                </div>
              </TableCell>
              <TableCell>
                {format(entry.createdAt, "dd.MM.yyyy")}
              </TableCell>
              <TableCell>
                <div className="flex space-x-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onClickDeleteEntry(entry)}
                    aria-label="Eintrag löschen"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onClickUpdateEntry(entry)}
                    aria-label="Eintrag bearbeiten"
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
};
