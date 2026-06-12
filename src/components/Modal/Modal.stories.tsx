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

// ========== 所有 story 使用内部组件，统一通过 useLocale 获取文本 ==========

const DefaultInner: React.FC = () => {
  const { locale } = useLocale();
  const [open, setOpen] = useState(false);
  const isZh = locale.code === 'zh-CN';
  return (
    <>
      <Button onClick={() => setOpen(true)}>{isZh ? '打开对话框' : 'Open Modal'}</Button>
      <Modal {...(isZh ? { title: '对话框' } : {})} open={open} onClose={() => setOpen(false)}>
        <p>{isZh ? '这是一个对话框。点击外部或按 Escape 键关闭。' : 'This is a modal dialog. Click outside or press Escape to close.'}</p>
      </Modal>
    </>
  );
};

export const Default: Story = {
  render: () => <DefaultInner />,
};

const WithFooterInner: React.FC = () => {
  const { locale } = useLocale();
  const [open, setOpen] = useState(false);
  const isZh = locale.code === 'zh-CN';
  return (
    <>
      <Button onClick={() => setOpen(true)}>{isZh ? '打开对话框' : 'Open Modal'}</Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={isZh ? '确认操作' : 'Confirm action'}
        footer={
          <>
            <Button variant="outline" onClick={() => setOpen(false)}>
              {locale.Modal.cancel}
            </Button>
            <Button onClick={() => setOpen(false)}>{locale.Modal.confirm}</Button>
          </>
        }
      >
        <p>{isZh ? '确定要执行此操作吗？' : 'Are you sure you want to perform this action?'}</p>
      </Modal>
    </>
  );
};

export const WithFooter: Story = {
  render: () => <WithFooterInner />,
};

const WithoutTitleInner: React.FC = () => {
  const { locale } = useLocale();
  const [open, setOpen] = useState(false);
  const isZh = locale.code === 'zh-CN';
  return (
    <>
      <Button onClick={() => setOpen(true)}>{isZh ? '打开对话框' : 'Open Modal'}</Button>
      <Modal open={open} onClose={() => setOpen(false)}>
        <p>{isZh ? '无标题对话框，适用于快速提示或通知。' : 'A modal without a title. Good for quick prompts or notifications.'}</p>
      </Modal>
    </>
  );
};

export const WithoutTitle: Story = {
  render: () => <WithoutTitleInner />,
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
