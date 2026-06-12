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
    placeholder: '请输入内容',
    labelSearch: '搜索框（带清空按钮）',
    labelPassword: '密码框',
    contentClearable: '可清空的内容',
  },

  Modal: {
    closeButtonAriaLabel: '关闭对话框',
    title: '国际化演示',
    cancel: '取消',
    confirm: '确认',
    bodyI18n: '这个对话框的标题、按钮文字、关闭按钮的 aria-label 都来自语言包。',
    bodyAriaLabel: '切换语言后，使用屏幕阅读器检查关闭按钮的标签。',
    rtlTitle: 'RTL 布局演示',
    rtlBody: '切换为 RTL 后，关闭按钮从右上角移到左上角，对话框内的文字和按钮布局从右到左。',
  },

  Form: {
    optional: '（选填）',
    required: '此项为必填',
    validating: '校验中...',
    submitFailed: '表单提交失败，请检查错误信息',
    labelName: '姓名',
    labelEmail: '邮箱',
    placeholderName: '请输入姓名',
    placeholderEmail: '请输入邮箱',
    submit: '提交',
    reset: '重置',
    i18nHint: '提示：不填任何内容直接点提交，观察错误提示的中英文变化。同时切换语言查看 label、placeholder、按钮文字的变化。',
    rtlHint: '提示：horizontal 布局下，切换 RTL 后 label 与输入框对齐方式自动翻转。',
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
