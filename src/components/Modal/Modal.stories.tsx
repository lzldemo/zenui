import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { Modal } from './index';
import { Button } from '../Button/index';
import { useLocale } from '../../LocaleProvider';

const meta: Meta<typeof Modal> = {
  title: 'Components/Modal',
  component: Modal,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    open: {
      control: 'boolean',
    },
    onClose: {
      action: 'closed',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Modal>;

export const Default: Story = {
  render: (args) => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open Modal</Button>
        <Modal {...args} open={open} onClose={() => setOpen(false)} title="Modal">
          <p>This is a modal dialog. Click outside or press Escape to close.</p>
        </Modal>
      </>
    );
  },
};

export const WithFooter: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open Modal</Button>
        <Modal
          open={open}
          onClose={() => setOpen(false)}
          title="Confirm action"
          footer={
            <>
              <Button variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setOpen(false)}>Confirm</Button>
            </>
          }
        >
          <p>Are you sure you want to perform this action?</p>
        </Modal>
      </>
    );
  },
};

export const WithoutTitle: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open Modal</Button>
        <Modal open={open} onClose={() => setOpen(false)}>
          <p>A modal without a title. Good for quick prompts or notifications.</p>
        </Modal>
      </>
    );
  },
};

// ========== 国际化演示 ==========
const I18nDemoInner: React.FC = () => {
  const { locale } = useLocale();
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>{locale.common.submit}</Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={locale.Modal.title}
        footer={
          <>
            <Button variant="outline" onClick={() => setOpen(false)}>
              {locale.Modal.cancel}
            </Button>
            <Button onClick={() => setOpen(false)}>{locale.Modal.confirm}</Button>
          </>
        }
      >
        <p>{locale.Modal.bodyI18n}</p>
        <p>{locale.Modal.bodyAriaLabel}</p>
      </Modal>
    </>
  );
};

export const I18nDemo: Story = {
  name: '🌍 国际化',
  render: () => <I18nDemoInner />,
};

// ========== RTL 布局演示 ==========
const RTLDemoInner: React.FC = () => {
  const { locale } = useLocale();
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>{locale.common.submit}</Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={locale.Modal.rtlTitle}
        footer={
          <>
            <Button variant="outline" onClick={() => setOpen(false)}>
              {locale.Modal.cancel}
            </Button>
            <Button onClick={() => setOpen(false)}>{locale.Modal.confirm}</Button>
          </>
        }
      >
        <p>{locale.Modal.rtlBody}</p>
      </Modal>
    </>
  );
};

export const RTLDemo: Story = {
  name: '🔤 RTL 布局',
  render: () => <RTLDemoInner />,
};
