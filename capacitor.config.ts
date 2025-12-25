
import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.ai.glass.assistant',
  appName: 'AI 智教眼镜助手',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  },
  plugins: {
    // You can configure plugins here in the future
  }
};

export default config;
