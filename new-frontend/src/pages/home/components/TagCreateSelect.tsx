import { useEffect, useState } from "react";
import { X } from "lucide-react";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { useApiClient } from "../../../adapter/api/useApiClient";
import { GetTags200ResponseInner } from "../../../adapter/api/__generated";

export type TagOption = {
  id?: string;
  label: string;
  value: string;
};

interface TagCreateSelectProps {
  selectedTags: TagOption[];
  onTagsChange: (tags: TagOption[]) => void;
}

export const TagCreateSelect = ({
  selectedTags,
  onTagsChange,
}: TagCreateSelectProps) => {
  const [availableTags, setAvailableTags] = useState<TagOption[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [open, setOpen] = useState(false);
  const apiClient = useApiClient();

  // Load tags on component mount
  useEffect(() => {
    const loadTags = async () => {
      try {
        const response = await apiClient.getTags();
        if (response.status === 200) {
          setAvailableTags(
            response.data.map((tag: GetTags200ResponseInner) => ({
              id: tag.id,
              label: tag.name ?? "",
              value: tag.name ?? "",
            }))
          );
        }
      } catch (error) {
        console.error("Error loading tags:", error);
      }
    };

    loadTags();
  }, [apiClient]);

  // Filter available tags based on current selection and input
  const filteredTags = availableTags
    .filter((tag) => !selectedTags.some((t) => t.value === tag.value))
    .filter((tag) =>
      tag.label.toLowerCase().includes(inputValue.toLowerCase())
    );

  // Handler functions
  const selectTag = (tag: TagOption) => {
    onTagsChange([...selectedTags, tag]);
    setInputValue("");
    setOpen(false);
  };

  const createTag = () => {
    const trimmedValue = inputValue.trim();
    if (
      !trimmedValue ||
      availableTags.some((tag) => tag.value === trimmedValue)
    )
      return;

    const newTag: TagOption = {
      label: trimmedValue,
      value: trimmedValue,
    };

    // Update both available and selected tags
    setAvailableTags((prev) => [...prev, newTag]);
    onTagsChange([...selectedTags, newTag]);
    setInputValue("");
    setOpen(false);
  };

  const removeTag = (tagToRemove: TagOption) => {
    onTagsChange(selectedTags.filter((tag) => tag.value !== tagToRemove.value));
  };

  return (
    <div>
      {/* Selected Tags */}
      <div className="flex flex-wrap gap-2 mb-2">
        {selectedTags.map((tag) => (
          <div
            key={tag.id || tag.value}
            className="flex items-center gap-1 bg-primary text-primary-foreground px-2 py-1 rounded-md text-sm"
          >
            {tag.label}
            <button
              type="button"
              onClick={() => removeTag(tag)}
              className="ml-1 hover:bg-primary-foreground/20 rounded-full p-0.5"
            >
              <X size={14} />
            </button>
          </div>
        ))}
      </div>

      {/* Tag Selection Command */}
      <div className="relative">
        <Command className="border rounded-md">
          <CommandInput
            placeholder="Tag suchen oder erstellen..."
            value={inputValue}
            onValueChange={(value) => {
              setInputValue(value);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
          />
          {open && (
            <CommandList className="absolute top-full left-0 right-0 z-10 bg-white border rounded-md shadow-md">
              <CommandEmpty>
                <div className="p-2 text-sm text-muted-foreground">
                  Keine Tags gefunden.{" "}
                  <button
                    type="button"
                    onClick={createTag}
                    className="text-primary hover:underline"
                  >
                    "{inputValue}" erstellen
                  </button>
                </div>
              </CommandEmpty>
              <CommandGroup heading="Vorhandene Tags">
                {filteredTags.map((tag) => (
                  <CommandItem
                    key={tag.id || tag.value}
                    onSelect={() => selectTag(tag)}
                  >
                    {tag.label}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          )}
        </Command>
      </div>
    </div>
  );
};
