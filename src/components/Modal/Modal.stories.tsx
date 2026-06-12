import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { Modal } from './index';
import { Button } from '../Button/index';

const meta: Meta<typeof Modal> = {
  title: 'Components/Modal',
  component: Modal,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
};

export default meta;
type Story = StoryObj<typeof Modal>;

const ModalWrapper: React.FC<{ open: boolean; onClose: () => void }> = ({ open, onClose }) => {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Modal Title"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={onClose}>Confirm</Button>
        </>
      }
    >
      <p>This is the modal content.</p>
      <p>You can put any content here, including forms, images, or text.</p>
    </Modal>
  );
};

const InteractiveModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
      <ModalWrapper open={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
};

export const Default: Story = {
  render: () => <InteractiveModal />,
};

export const WithDestroyOnClose: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);
    const [count, setCount] = useState(0);

    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Open Modal (Destroy on Close)</Button>
        <p style={{ marginTop: '8px' }}>Modal opened count: {count}</p>
        <Modal
          open={isOpen}
          onClose={() => {
            setIsOpen(false);
            setCount((c) => c + 1);
          }}
          title="Destroy on Close"
          destroyOnClose
          footer={<Button onClick={() => setIsOpen(false)}>Close</Button>}
        >
          <p>This modal destroys its DOM when closed.</p>
          <p>Check the Elements panel - the Modal disappears when closed.</p>
        </Modal>
      </>
    );
  },
};

export const ConfirmationModal: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <>
        <Button variant="danger" onClick={() => setIsOpen(true)}>
          Delete Item
        </Button>
        <Modal
          open={isOpen}
          onClose={() => setIsOpen(false)}
          title="Confirm Deletion"
          footer={
            <>
              <Button variant="outline" onClick={() => setIsOpen(false)}>
                Cancel
              </Button>
              <Button variant="danger" onClick={() => setIsOpen(false)}>
                Delete
              </Button>
            </>
          }
        >
          <p>Are you sure you want to delete this item?</p>
          <p style={{ color: 'var(--zen-colors-textSecondary)' }}>This action cannot be undone.</p>
        </Modal>
      </>
    );
  },
};

export const CustomWidth: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Open Wide Modal</Button>
        <Modal
          open={isOpen}
          onClose={() => setIsOpen(false)}
          title="Custom Width Modal"
          width={800}
          footer={<Button onClick={() => setIsOpen(false)}>Close</Button>}
        >
          <p>This modal has a custom width of 800px.</p>
        </Modal>
      </>
    );
  },
};
