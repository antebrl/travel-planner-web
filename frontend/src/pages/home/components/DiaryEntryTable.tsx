import { DiaryEntry } from "../../../adapter/api/__generated";
import {
  HStack,
  IconButton,
  Table,
  TableContainer,
  Tag,
  Tbody,
  Td,
  Th,
  Thead,
  Tr,
} from "@chakra-ui/react";
import { DeleteIcon, EditIcon } from "@chakra-ui/icons";
import { format } from "date-fns";

export const DiaryEntryTable = ({
                                  data,
                                  onClickDeleteEntry,
                                  onClickUpdateEntry,
                                }: {
  data: DiaryEntry[];
  onClickDeleteEntry: (diaryEntry: DiaryEntry) => void;
  onClickUpdateEntry: (diaryEntry: DiaryEntry) => void;
}) => {
  return (
    <TableContainer>
      <Table variant="simple">
        <Thead>
          <Tr>
            <Th>Titel</Th>
            <Th>Inhalt</Th>
            <Th>Tags</Th>
            <Th>Erstelldatum</Th>
            <Th>Aktionen</Th>
          </Tr>
        </Thead>
        <Tbody>
          {data.map((entry) => {
            return (
              <Tr key={entry.id}>
                <Td>{entry.title}</Td>
                <Td>{entry.content}</Td>
                <Td>
                  <HStack>
                    {entry.tags?.map((tag) => (
                      <Tag colorScheme={"blue"} key={tag.id}>
                        {tag.name}
                      </Tag>
                    ))}
                  </HStack>
                </Td>
                <Td>{format(new Date(entry.createdAt), "dd.MM.yyyy")}</Td>
                <Td>
                  <IconButton
                    aria-label={"Eintrag löschen"}
                    icon={<DeleteIcon />}
                    onClick={() => onClickDeleteEntry(entry)}
                  />{" "}
                  <IconButton
                    aria-label={"Eintrag bearbeiten"}
                    icon={<EditIcon />}
                    onClick={() => onClickUpdateEntry(entry)}
                  />{" "}
                </Td>
              </Tr>
            );
          })}
        </Tbody>
      </Table>
    </TableContainer>
  );
};
