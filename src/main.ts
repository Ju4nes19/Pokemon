import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';  // ← Importar 'App' en lugar de 'AppComponent'

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));