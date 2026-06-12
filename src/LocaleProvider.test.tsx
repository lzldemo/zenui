import React from 'react';
import { render, screen } from '@testing-library/react';
import LocaleProvider, { useLocale } from './LocaleProvider';

// 测试用消费者组件
const TestConsumer: React.FC = () => {
  const { locale, isRTL, direction } = useLocale();
  return (
    <div>
      <span data-testid="code">{locale.code}</span>
      <span data-testid="confirm">{locale.common.confirm}</span>
      <span data-testid="loading">{locale.common.loading}</span>
      <span data-testid="direction">{direction}</span>
      <span data-testid="isRTL">{String(isRTL)}</span>
    </div>
  );
};

describe('LocaleProvider', () => {
  it('应该默认使用中文（未包裹 Provider 时）', () => {
    render(<TestConsumer />);
    expect(screen.getByTestId('code')).toHaveTextContent('zh-CN');
    expect(screen.getByTestId('confirm')).toHaveTextContent('确认');
    expect(screen.getByTestId('direction')).toHaveTextContent('ltr');
    expect(screen.getByTestId('isRTL')).toHaveTextContent('false');
  });

  it('应该支持切换到英文', () => {
    render(
      <LocaleProvider locale="en-US">
        <TestConsumer />
      </LocaleProvider>
    );
    expect(screen.getByTestId('code')).toHaveTextContent('en-US');
    expect(screen.getByTestId('confirm')).toHaveTextContent('Confirm');
    expect(screen.getByTestId('loading')).toHaveTextContent('Loading...');
  });

  it('应该设置 document.dir 和 lang（en-US）', () => {
    render(
      <LocaleProvider locale="en-US">
        <TestConsumer />
      </LocaleProvider>
    );
    expect(document.documentElement.dir).toBe('ltr');
    expect(document.documentElement.lang).toBe('en-US');
  });

  it('中文为 LTR 布局', () => {
    render(
      <LocaleProvider locale="zh-CN">
        <TestConsumer />
      </LocaleProvider>
    );
    expect(document.documentElement.dir).toBe('ltr');
  });

  it('中文语言包的通用文案正确', () => {
    render(
      <LocaleProvider locale="zh-CN">
        <TestConsumer />
      </LocaleProvider>
    );
    expect(screen.getByTestId('confirm')).toHaveTextContent('确认');
    expect(screen.getByTestId('loading')).toHaveTextContent('加载中...');
  });
});
