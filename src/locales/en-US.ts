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
  },

  Modal: {
    closeButtonAriaLabel: 'Close dialog',
  },

  Form: {
    optional: ' (optional)',
    required: 'This field is required',
    validating: 'Validating...',
    submitFailed: 'Form submission failed, please check errors',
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
