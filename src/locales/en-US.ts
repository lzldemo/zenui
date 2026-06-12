// src/locales/en-US.ts
import { ZenUILocale } from './types';

const enUS: ZenUILocale = {
  code: 'en-US',

  common: {
    confirm: 'Confirm',
    cancel: 'Cancel',
    close: 'Close',
    loading: 'Loading...',
    noData: 'No data',
    reset: 'Reset',
    submit: 'Submit',
  },

  Button: {
    loadingText: 'Loading',
  },

  Input: {
    clear: 'Clear',
    showPassword: 'Show password',
    hidePassword: 'Hide password',
    placeholder: 'Enter text...',
    labelSearch: 'Search (with clear button)',
    labelPassword: 'Password',
    contentClearable: 'Clearable content',
  },

  Modal: {
    closeButtonAriaLabel: 'Close dialog',
    title: 'I18n demo',
    cancel: 'Cancel',
    confirm: 'Confirm',
    bodyI18n: 'The title, button labels, and close button aria-label of this dialog all come from the locale.',
    bodyAriaLabel: 'Switch language, then use a screen reader to check the close button label.',
    rtlTitle: 'RTL layout demo',
    rtlBody: 'After switching to RTL, the close button moves from the top right to the top left, and text and button layout flows from right to left.',
  },

  Form: {
    optional: ' (optional)',
    required: 'This field is required',
    validating: 'Validating...',
    submitFailed: 'Form submission failed, please check errors',
    labelName: 'Name',
    labelEmail: 'Email',
    placeholderName: 'Enter your name',
    placeholderEmail: 'Enter your email',
    submit: 'Submit',
    reset: 'Reset',
    i18nHint: 'Tip: Submit without filling anything, observe the error messages change with language. Also watch labels, placeholders, and button text update when you switch language.',
    rtlHint: 'Tip: In horizontal layout, switching to RTL flips label and input alignment automatically.',
  },

  Table: {
    emptyText: 'No data',
    loadingText: 'Loading...',
    sortAsc: 'Sort ascending',
    sortDesc: 'Sort descending',
  },

  DatePicker: {
    placeholder: 'Select date',
    clear: 'Clear',
    today: 'Today',
    monthNames: [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ],
    weekDayNames: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    weekDayNamesShort: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
    formatDisplay: (date: Date) => {
      const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
      return `${monthNames[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
    },
  },
};

export default enUS;
