/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// In-memory fallback if localStorage is blocked or throws inside an iframe
const memoryStore: Record<string, string> = {};

export const safeStorage = {
  getItem(key: string): string | null {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      console.warn('localStorage is blocked or unavailable. Falling back to memory store.', e);
      return memoryStore[key] || null;
    }
  },
  setItem(key: string, value: string): void {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      console.warn('localStorage is blocked or unavailable. Falling back to memory store.', e);
      memoryStore[key] = value;
    }
  },
  removeItem(key: string): void {
    try {
      localStorage.removeItem(key);
    } catch (e) {
      console.warn('localStorage is blocked or unavailable. Falling back to memory store.', e);
      delete memoryStore[key];
    }
  }
};
