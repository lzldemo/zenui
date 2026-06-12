// src/locales/zh-CN.ts
import { ZenUILocale } from './types';

const zhCN: ZenUILocale = {
  code: 'zh-CN',

  common: {
    confirm: '确认',
    cancel: '取消',
    close: '关闭',
    loading: '加载中...',
    noData: '暂无数据',
    reset: '重置',
    submit: '提交',
  },

  Button: {
    loadingText: '加载中',
  },

  Input: {
    clear: '清空',
    showPassword: '显示密码',
    hidePassword: '隐藏密码',
  },

  Modal: {
    closeButtonAriaLabel: '关闭对话框',
  },

  Form: {
    optional: '（选填）',
    required: '此项为必填',
    validating: '校验中...',
    submitFailed: '表单提交失败，请检查错误信息',
  },

  Table: {
    emptyText: '暂无数据',
    loadingText: '加载中...',
    sortAsc: '升序',
    sortDesc: '降序',
  },

  DatePicker: {
    placeholder: '请选择日期',
    clear: '清空',
    today: '今天',
    monthNames: [
      '一月',
      '二月',
      '三月',
      '四月',
      '五月',
      '六月',
      '七月',
      '八月',
      '九月',
      '十月',
      '十一月',
      '十二月',
    ],
    weekDayNames: ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'],
    weekDayNamesShort: ['日', '一', '二', '三', '四', '五', '六'],
    formatDisplay: (date: Date) => {
      const year = date.getFullYear();
      const month = date.getMonth() + 1;
      const day = date.getDate();
      return `${year}年${month}月${day}日`;
    },
  },
};

export default zhCN;
