// Ensure Angular compiler runtime flags are defined in browser
(globalThis as any).ngDevMode = (globalThis as any).ngDevMode ?? false;
(globalThis as any).ngServerMode = (globalThis as any).ngServerMode ?? false;
(globalThis as any).ngI18nClosureMode = (globalThis as any).ngI18nClosureMode ?? false;

import { initFederation } from '@angular-architects/native-federation';


/**
 * Loads the federation manifest, skipping any remotes that are unavailable.
 * This allows the shell to start even when not all remote MFEs are running.
 */
/**
 * Loads the federation manifest and initializes all micro-frontends.
 */
async function loadManifestSafe(): Promise<Record<string, string>> {
  try {
    const resp = await fetch('/federation.manifest.json');
    if (!resp.ok) {
      console.warn('[NF] Could not load /federation.manifest.json, falling back to assets.');
      const fallbackResp = await fetch('/assets/federation.manifest.json');
      if (fallbackResp.ok) {
        return await fallbackResp.json();
      }
      return {};
    }
    const manifest: Record<string, string> = await resp.json();
    console.info(`[NF] Loaded federation manifest with ${Object.keys(manifest).length} remotes:`, Object.keys(manifest));
    return manifest;
  } catch (err) {
    console.warn('[NF] Federation manifest load failed, running standalone.', err);
    return {};
  }
}

loadManifestSafe()
  .then((manifest) => initFederation(manifest))
  .then(() => import('./app/app.config'))
  .catch((err) => console.error('[NF] Bootstrap error:', err));
