import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import Button from './Button';
import LocaleProvider from '../../LocaleProvider';

describe('Button', () => {
  describe('渲染', () => {
    it('应该正确渲染按钮文本', () => {
      render(<Button>点击我</Button>);
      expect(screen.getByRole('button', { name: '点击我' })).toBeInTheDocument();
    });

    it('应该渲染所有变体的按钮', () => {
      const { container } = render(
        <>
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
        </>
      );
      const buttons = container.querySelectorAll('button');
      expect(buttons).toHaveLength(5);
    });

    it('应该在加载时显示加载图标', () => {
      render(
        <Button loading data-testid="loading-btn">
          加载中
        </Button>
      );
      const button = screen.getByTestId('loading-btn');
      expect(button).toHaveAttribute('aria-busy', 'true');
    });
  });

  describe('交互', () => {
    it('应该在点击时触发 onClick', async () => {
      const handleClick = jest.fn();
      render(<Button onClick={handleClick}>点击</Button>);

      await userEvent.click(screen.getByRole('button', { name: '点击' }));
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('应该在禁用时不触发 onClick', async () => {
      const handleClick = jest.fn();
      render(
        <Button disabled onClick={handleClick}>
          禁用
        </Button>
      );

      await userEvent.click(screen.getByRole('button', { name: '禁用' }));
      expect(handleClick).not.toHaveBeenCalled();
    });

    it('应该在加载时不触发 onClick', async () => {
      const handleClick = jest.fn();
      render(
        <Button loading data-testid="loading-btn" onClick={handleClick}>
          加载
        </Button>
      );

      await userEvent.click(screen.getByTestId('loading-btn'));
      expect(handleClick).not.toHaveBeenCalled();
    });
  });

  describe('无障碍 (a11y)', () => {
    it('默认按钮应该无无障碍违规', async () => {
      const { container } = render(<Button>无障碍按钮</Button>);
      const results = await axe(container);
      // @ts-expect-error - jest-axe custom matcher
      expect(results).toHaveNoViolations();
    });

    it('图标按钮必须有 aria-label', async () => {
      const warnSpy = jest.spyOn(console, 'warn').mockImplementation();
      render(<Button variant="primary" icon={<span aria-hidden="true">🔍</span>} />);
      expect(warnSpy).toHaveBeenCalledWith(expect.stringContaining('aria-label'));
      warnSpy.mockRestore();
    });

    it('图标按钮有 aria-label 时应无违规', async () => {
      const { container } = render(
        <Button aria-label="搜索">
          <span aria-hidden="true">🔍</span>
        </Button>
      );
      const results = await axe(container);
      // @ts-expect-error - jest-axe custom matcher
      expect(results).toHaveNoViolations();
    });
  });

  describe('Props 透传', () => {
    it('应该支持 type 属性', () => {
      render(<Button type="submit">提交</Button>);
      expect(screen.getByRole('button')).toHaveAttribute('type', 'submit');
    });

    it('应该支持 data-testid', () => {
      render(<Button data-testid="my-button">测试</Button>);
      expect(screen.getByTestId('my-button')).toBeInTheDocument();
    });

    it('应该支持 className 自定义', () => {
      render(<Button className="custom-class">自定义</Button>);
      expect(screen.getByRole('button')).toHaveClass('custom-class');
    });
  });

  describe('国际化 (i18n)', () => {
    it('默认（中文）加载按钮应显示中文加载文本', () => {
      render(
        <Button loading data-testid="zh-btn">
          提交
        </Button>
      );
      const btn = screen.getByTestId('zh-btn');
      expect(btn).toHaveAttribute('aria-busy', 'true');
      expect(btn.querySelector('.visually-hidden')?.textContent).toBe('加载中');
    });

    it('英文环境下加载按钮应显示英文加载文本', () => {
      render(
        <LocaleProvider locale="en-US">
          <Button loading data-testid="en-btn">
            Submit
          </Button>
        </LocaleProvider>
      );
      const btn = screen.getByTestId('en-btn');
      expect(btn).toHaveAttribute('aria-busy', 'true');
      expect(btn.querySelector('.visually-hidden')?.textContent).toBe('Loading');
    });
  });
});
