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

// ========== 国际化演示 ==========
export const I18nDemo: Story = {
  name: '🌍 国际化',
  render: () => {
    const { locale } = useLocale();
    const isZh = locale.code === 'zh-CN';
    const [open, setOpen] = useState(false);
    return (
      <div>
        <Button onClick={() => setOpen(true)}>{isZh ? '打开对话框' : 'Open dialog'}</Button>
        <Modal
          open={open}
          onClose={() => setOpen(false)}
          title={isZh ? '国际化演示' : 'I18n demo'}
          footer={
            <>
              <Button variant="outline" onClick={() => setOpen(false)}>
                {isZh ? '取消' : 'Cancel'}
              </Button>
              <Button onClick={() => setOpen(false)}>{isZh ? '确认' : 'Confirm'}</Button>
            </>
          }
        >
          <p>{isZh ? '这个对话框的关闭按钮使用了语言包中的文本。' : 'The close button of this dialog uses text from the locale.'}</p>
          <p>{isZh ? '切换语言后，用屏幕阅读器检查关闭按钮的标签。' : 'Switch language and use a screen reader to check the close button label.'}</p>
        </Modal>
      </div>
    );
  },
};

// ========== RTL 布局演示 ==========
export const RTLDemo: Story = {
  name: '🔤 RTL 布局',
  render: () => {
    const { locale } = useLocale();
    const isZh = locale.code === 'zh-CN';
    const [open, setOpen] = useState(false);
    return (
      <div>
        <Button onClick={() => setOpen(true)}>{isZh ? '打开对话框' : 'Open dialog'}</Button>
        <Modal
          open={open}
          onClose={() => setOpen(false)}
          title={isZh ? 'RTL 布局演示' : 'RTL layout demo'}
          footer={
            <>
              <Button variant="outline" onClick={() => setOpen(false)}>
                {isZh ? '取消' : 'Cancel'}
              </Button>
              <Button onClick={() => setOpen(false)}>{isZh ? '确认' : 'Confirm'}</Button>
            </>
          }
        >
          <p>{isZh ? '切换 RTL 后观察：' : 'After switching to RTL, observe:'}</p>
          <ul>
            <li>{isZh ? '关闭按钮从右上角移到左上角（通过 CSS inset-inline-end）' : 'Close button moves from the right to the left (via CSS inset-inline-end)'}</li>
            <li>{isZh ? '对话框内文字的对齐方向' : 'Text direction within the dialog'}</li>
            <li>{isZh ? '底部按钮顺序的视觉方向' : 'Visual order of footer buttons'}</li>
          </ul>
        </Modal>
      </div>
    );
  },
};
