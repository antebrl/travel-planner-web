import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { X, Plus } from 'lucide-react';
import { Badge } from './ui/badge';

export interface GenericItem {
  id?: string | number;
  name: string;
  value?: string;
  [key: string]: unknown; // Allow for additional properties
}

interface GenericItemListProps {
  items: GenericItem[];
  onChange: (items: GenericItem[]) => void;
  namePlaceholder: string;
  valuePlaceholder?: string;
  showValueInput?: boolean;
  valueType?: 'text' | 'url';
  maxDisplayLength?: number;
  validateValue?: (value: string) => boolean | string;
}

export const GenericItemList: React.FC<GenericItemListProps> = ({
  items,
  onChange,
  namePlaceholder,
  valuePlaceholder = '',
  showValueInput = false,
  valueType = 'text',
  maxDisplayLength = 30,
  validateValue,
}) => {
  const [newItemName, setNewItemName] = useState('');
  const [newItemValue, setNewItemValue] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const addItem = () => {
    if (newItemName.trim() === '') return;

    // Validate the main field if validation function is provided
    if (validateValue) {
      const validationResult = validateValue(newItemName.trim());
      if (validationResult !== true) {
        setValidationError(
          typeof validationResult === 'string'
            ? validationResult
            : 'Invalid value',
        );
        return;
      }
    }

    if (showValueInput && newItemValue.trim() !== '') {
      // We could add additional validation for the value field if needed in the future
    }

    setValidationError(null);

    const newItem: GenericItem = {
      name: newItemName.trim(),
    };

    if (showValueInput && newItemValue.trim() !== '') {
      newItem.value = newItemValue.trim();
    }

    onChange([...items, newItem]);
    setNewItemName('');
    setNewItemValue('');
  };

  const removeItem = (index: number) => {
    const newItems = [...items];
    newItems.splice(index, 1);
    onChange(newItems);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addItem();
    }
  };
  const displayValue = (item: GenericItem) => {
    if (!showValueInput || !item.value) return item.name;

    const displayText =
      item.value.length > maxDisplayLength
        ? `${item.value.substring(0, maxDisplayLength - 3)}...`
        : item.value;

    return (
      <div className="flex flex-col">
        <span>{item.name}</span>
        {item.value && (
          <span className="text-xs text-white/80">{displayText}</span>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-3">
      {' '}
      <div className="flex flex-wrap gap-2">
        {items.map((item, index) => (
          <Badge
            key={index}
            variant={`default`}
            className={`py-1.5 px-3 bg-primary/80 hover:bg-primary/80 ${
              showValueInput ? 'items-start' : 'items-center'
            }`}
          >
            {displayValue(item)}
            <button
              type="button"
              onClick={() => removeItem(index)}
              className={`ml-2 text-red-500 hover:text-red-700`}
            >
              <X className="h-3 w-3" />
            </button>
          </Badge>
        ))}
      </div>
      <div className={`flex ${showValueInput ? 'flex-col' : ''} gap-2`}>
        <div className="flex gap-2 w-full">
          <Input
            value={newItemName}
            onChange={(e) => setNewItemName(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={namePlaceholder}
            className="flex-1"
          />
          {!showValueInput && (
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={addItem}
            >
              <Plus className="h-4 w-4" />
            </Button>
          )}
        </div>

        {showValueInput && (
          <div className="flex gap-2 w-full">
            <Input
              value={newItemValue}
              onChange={(e) => {
                setNewItemValue(e.target.value);
                setValidationError(null);
              }}
              onKeyDown={handleKeyDown}
              placeholder={valuePlaceholder}
              type={valueType}
              className={`flex-1 ${validationError ? 'border-red-500' : ''}`}
            />
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={addItem}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        )}

        {validationError && (
          <p className="text-red-500 text-sm mt-1">{validationError}</p>
        )}
      </div>
    </div>
  );
};
