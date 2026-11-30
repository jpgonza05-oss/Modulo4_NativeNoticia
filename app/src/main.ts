import { platformNativeScript, runNativeScriptAngularApp } from '@nativescript/angular';

// Registra el módulo de Firebase Cloud Messaging
import '@nativescript/firebase-messaging';

import { AppModule } from './app/app.module';

runNativeScriptAngularApp({
  appModuleBootstrap: () => platformNativeScript().bootstrapModule(AppModule),
});
