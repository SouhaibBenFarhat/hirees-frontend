// Makes the jest-dom matchers (toBeInTheDocument, toHaveClass, …) visible to TypeScript in
// test files. The runtime registration lives in vitest.setup.ts; this brings the matching
// type augmentation into the compiled program.
import '@testing-library/jest-dom/vitest';
