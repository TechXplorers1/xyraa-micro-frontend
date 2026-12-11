// Initialize Angular dev/runtime mode flags if not defined by host environment
(globalThis as any).ngDevMode = (globalThis as any).ngDevMode ?? false;
(globalThis as any).ngServerMode = (globalThis as any).ngServerMode ?? false;
(globalThis as any).ngI18nClosureMode = (globalThis as any).ngI18nClosureMode ?? false;

import('./bootstrap').catch((err) => console.error(err));
