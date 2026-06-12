import { validateField } from './validate';
import { FormRule } from './FormContext';

describe('validateField', () => {
  it('应该在 required 且值为空时返回错误', () => {
    const rules: FormRule[] = [{ required: true, message: '此字段必填' }];
    expect(validateField('', rules, {})).toBe('此字段必填');
    expect(validateField(undefined, rules, {})).toBe('此字段必填');
    expect(validateField(null, rules, {})).toBe('此字段必填');
  });

  it('应该在 required 且有值时返回 undefined', () => {
    const rules: FormRule[] = [{ required: true }];
    expect(validateField('hello', rules, {})).toBeUndefined();
  });

  it('应该校验 min 规则（字符串）', () => {
    const rules: FormRule[] = [{ min: 3, message: '至少3个字符' }];
    expect(validateField('ab', rules, {})).toBe('至少3个字符');
    expect(validateField('abc', rules, {})).toBeUndefined();
  });

  it('应该校验 max 规则（字符串）', () => {
    const rules: FormRule[] = [{ max: 5, message: '最多5个字符' }];
    expect(validateField('abcdef', rules, {})).toBe('最多5个字符');
    expect(validateField('abc', rules, {})).toBeUndefined();
  });

  it('应该校验 pattern 规则', () => {
    const rules: FormRule[] = [{ pattern: /^\d+$/, message: '必须是数字' }];
    expect(validateField('abc', rules, {})).toBe('必须是数字');
    expect(validateField('123', rules, {})).toBeUndefined();
  });

  it('应该支持自定义校验函数', () => {
    const rules: FormRule[] = [
      {
        validator: (value) => (value === 'zenui' ? true : '必须输入 zenui'),
      },
    ];
    expect(validateField('other', rules, {})).toBe('必须输入 zenui');
    expect(validateField('zenui', rules, {})).toBeUndefined();
  });

  it('应该在值为空且非必填时跳过其他校验', () => {
    const rules: FormRule[] = [
      { min: 3, message: '至少3个字符' },
      { pattern: /^\d+$/, message: '必须是数字' },
    ];
    expect(validateField('', rules, {})).toBeUndefined();
  });
});
