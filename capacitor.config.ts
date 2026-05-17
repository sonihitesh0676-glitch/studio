import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.globorate.pro',
  appName: 'GloboRate Pro',
  webDir: 'out',
  server: {
    androidScheme: 'https'
  }
};

export default config;