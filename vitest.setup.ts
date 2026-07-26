// Runtime setup for the Vitest suite (jsdom environment).
//
// Registers jest-dom matchers (toBeInTheDocument, …) against Vitest's expect, and unmounts
// React trees between tests so the jsdom document stays isolated.
import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

afterEach(() => {
  cleanup();
});
