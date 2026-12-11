import { initFederation } from '@angular-architects/native-federation';
import manifest from './assets/federation.manifest.json';
initFederation(manifest)
  .catch(err => console.error(err))
  .then(() => import('./app/app.config'))
  .then(m => m.appConfig)
  .catch(err => console.error(err));
