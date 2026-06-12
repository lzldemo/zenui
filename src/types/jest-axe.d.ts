declare module 'jest-axe' {
  export function toHaveNoViolations(): void;
  export function axe(element?: HTMLElement | string): {
    analyze(): Promise<any>;
  };
}
