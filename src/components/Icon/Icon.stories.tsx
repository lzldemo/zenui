import type { Meta, StoryObj } from '@storybook/react';
import {
  SearchIcon,
  CloseIcon,
  ArrowDownIcon,
  CheckIcon,
  InfoIcon,
  WarningIcon,
  CalendarIcon,
  EditIcon,
  DeleteIcon,
  EyeIcon,
} from './index';

const meta: Meta = {
  title: 'Components/Icon',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
};

export default meta;

export const AllIcons: StoryObj = {
  render: () => (
    <div
      style={{
        display: 'flex',
        gap: '20px',
        flexWrap: 'wrap',
        fontSize: '32px',
      }}
    >
      <SearchIcon aria-label="Search" />
      <CloseIcon aria-label="Close" />
      <ArrowDownIcon aria-label="Arrow Down" />
      <CheckIcon aria-label="Check" />
      <InfoIcon aria-label="Info" />
      <WarningIcon aria-label="Warning" />
      <CalendarIcon aria-label="Calendar" />
      <EditIcon aria-label="Edit" />
      <DeleteIcon aria-label="Delete" />
      <EyeIcon aria-label="Eye" />
    </div>
  ),
};

export const DifferentSizes: StoryObj = {
  render: () => (
    <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
      <SearchIcon size={16} aria-label="Small" />
      <SearchIcon size={24} aria-label="Medium" />
      <SearchIcon size={32} aria-label="Large" />
      <SearchIcon size="2rem" aria-label="Extra Large" />
    </div>
  ),
};

export const DifferentColors: StoryObj = {
  render: () => (
    <div style={{ display: 'flex', gap: '16px', fontSize: '32px' }}>
      <div style={{ color: 'var(--zen-colors-primary)' }}>
        <InfoIcon aria-label="Primary" />
      </div>
      <div style={{ color: 'var(--zen-colors-danger)' }}>
        <WarningIcon aria-label="Danger" />
      </div>
      <div style={{ color: 'var(--zen-colors-success)' }}>
        <CheckIcon aria-label="Success" />
      </div>
    </div>
  ),
};
