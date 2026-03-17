//Archivo: app.config.ts
// Configuración de las capacidades globales de la app

import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
// import { provideHttpClient } from '@angular/common/http';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    // Permite HttpClient en toda la app
    provideHttpClient(withFetch()),
    // Permite animaciones de angula material
    provideAnimationsAsync(),
  ],
};