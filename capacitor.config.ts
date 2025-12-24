import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.greenland.app',
  appName: 'greenland-app',
  webDir: 'out',
  server: {
    "androidScheme": "https"
  }
};

export default config;
