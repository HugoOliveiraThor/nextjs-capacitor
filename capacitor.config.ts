import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.test.nextjscapacitorapp',
  appName: 'nextjs-capacitor-testing',
  webDir: 'out',
  server: {
    androidScheme: 'https'
  }
};

export default config;
