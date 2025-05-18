import React from 'react';
import { GenericItemList, GenericItem } from './generic-item-list';

// Activity List Component
export interface Activity {
  name: string;
  address?: string;
}

interface ActivityListProps {
  value: Activity[];
  onChange: (value: Activity[]) => void;
}

export const ActivityList: React.FC<ActivityListProps> = ({
  value,
  onChange,
}) => {
  const mapToGenericItems = (activities: Activity[]): GenericItem[] => {
    return activities.map((activity) => ({
      name: activity.name,
      value: activity.address || '',
    }));
  };

  const mapFromGenericItems = (items: GenericItem[]): Activity[] => {
    return items.map((item) => ({
      name: item.name,
      ...(item.value ? { address: item.value } : {}),
    }));
  };

  return (
    <GenericItemList
      items={mapToGenericItems(value)}
      onChange={(items) => onChange(mapFromGenericItems(items))}
      namePlaceholder="Activity name..."
      valuePlaceholder="Address (optional)..."
      showValueInput={true}
    />
  );
};

// Participant List Component
export interface Participant {
  name: string;
}

interface ParticipantListProps {
  value: Participant[];
  onChange: (value: Participant[]) => void;
}

export const ParticipantList: React.FC<ParticipantListProps> = ({
  value,
  onChange,
}) => {
  const mapToGenericItems = (participants: Participant[]): GenericItem[] => {
    return participants.map((participant) => ({
      name: participant.name,
    }));
  };

  const mapFromGenericItems = (items: GenericItem[]): Participant[] => {
    return items.map((item) => ({
      name: item.name,
    }));
  };

  return (
    <GenericItemList
      items={mapToGenericItems(value)}
      onChange={(items) => onChange(mapFromGenericItems(items))}
      namePlaceholder="Add participant..."
    />
  );
};

// Image List Component
interface ImageListProps {
  value: string[];
  onChange: (value: string[]) => void;
}

export const ImageList: React.FC<ImageListProps> = ({ value, onChange }) => {
  const mapToGenericItems = (urls: string[]): GenericItem[] => {
    return urls.map((url) => ({
      name: url,
    }));
  };

  const mapFromGenericItems = (items: GenericItem[]): string[] => {
    return items.map((item) => item.name);
  };
  // URL validation function
  const validateImageUrl = (url: string): boolean | string => {
    try {
      new URL(url);
      return true;
    } catch (e) {
      return 'Please enter a valid URL';
    }
  };

  return (
    <GenericItemList
      items={mapToGenericItems(value)}
      onChange={(items) => onChange(mapFromGenericItems(items))}
      namePlaceholder="Add image URL..."
      maxDisplayLength={40}
      validateValue={validateImageUrl}
      valueType="url"
    />
  );
};
