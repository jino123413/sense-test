import { defineConfig } from '@apps-in-toss/web-framework/config';

export default defineConfig({
  appName: 'sense-test',
  web: {
    host: '0.0.0.0',
    port: 8081,
    commands: {
      dev: 'rsbuild dev',
      build: 'rsbuild build',
    },
  },
  permissions: [],
  outdir: 'dist',
  brand: {
    displayName: '눈치 있는 사람',
    icon: 'https://raw.githubusercontent.com/jino123413/app-logos/master/sense-test.png',
    primaryColor: '#0EA5E9',
    bridgeColorMode: 'basic',
  },
  webViewProps: {
    type: 'partner',
  },
});
