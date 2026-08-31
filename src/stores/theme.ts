import { writable } from 'svelte/store';

const storedTheme = typeof window !== 'undefined' ? localStorage.getItem('theme') || 'light' : 'light';

export const theme = writable<'light' | 'dark'>(storedTheme as 'light' | 'dark');

export function initTheme() {
  if (typeof window === 'undefined') return;
  const current = localStorage.getItem('theme') || 'light';
  theme.set(current as 'light' | 'dark');
  if (current === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
}

export function toggleTheme() {
  theme.update(t => {
    const next = t === 'light' ? 'dark' : 'light';
    if (typeof window !== 'undefined') {
      localStorage.setItem('theme', next);
      if (next === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }
    return next;
  });
}
