/**
 * Vite SSR server entry.
 *
 * App.tsx requires KernelProvider (async browser boot), so it cannot be
 * renderToString'd directly. NotepadApp is a self-contained pdui app with
 * no kernel dependency — use it as the SSR-safe shell.
 *
 * For a full-shell SSR setup, wrap App with KernelProvider and accept that
 * the server emits the fallback HTML; the client boots the kernel and
 * re-renders via hydrateRoot.
 */
import { renderToString } from 'react-dom/server';
import { SSRProvider, injectStateScript } from '@windeath44/core/ssr';
import type { HydrationPayload } from '@windeath44/core/ssr';
import { NotepadApp } from './apps/NotepadApp';

export interface RenderResult {
  html: string;
  headScripts: string;
}

export function render(payload: HydrationPayload = { version: 1 }): RenderResult {
  const html = renderToString(
    <SSRProvider payload={payload}>
      <NotepadApp />
    </SSRProvider>,
  );

  return { html, headScripts: injectStateScript(payload) };
}
