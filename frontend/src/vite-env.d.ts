/// <reference types="vite/client" />

import type { PublicSiteData } from "./context/PublicSiteDataContext";

declare global {
  interface Window {
    __PUBLIC_SITE_DATA__?: PublicSiteData;
  }
}

declare module '@editorjs/checklist';
declare module '@editorjs/marker';
declare module '@editorjs/inline-code';
