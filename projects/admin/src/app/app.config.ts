import { ApplicationConfig, provideZoneChangeDetection } from "@angular/core";
import { provideRouter } from "@angular/router";
import { bootstrapApplication } from "@angular/platform-browser";
import { AppComponent } from "./app";
import { ADMIN_ROUTES } from "./app.routes";
export const appConfig: ApplicationConfig = {
  providers: [provideZoneChangeDetection({ eventCoalescing: true }), provideRouter(ADMIN_ROUTES)],
};
bootstrapApplication(AppComponent, appConfig).catch(console.error);
