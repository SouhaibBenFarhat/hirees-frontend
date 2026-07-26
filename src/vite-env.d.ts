/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Base URL of the hirees backend API. See src/lib/api.ts. */
  readonly VITE_API_BASE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
