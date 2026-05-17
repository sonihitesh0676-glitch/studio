# GloboRate Pro - Deployment Guide

This app is now prepared with PWA metadata and is ready for professional use.

## How to publish to the Google Play Store

To get this app into the Play Store, follow these steps:

1. **Build the Web App**: Run `npm run build` to generate the production-ready files.
2. **Use Capacitor**:
   - Install Capacitor: `npm install @capacitor/core @capacitor/cli`
   - Initialize: `npx cap init GloboRate com.yourname.globorate`
   - Add Android: `npm install @capacitor/android && npx cap add android`
3. **Generate Assets**: Use `@capacitor/assets` to generate your app icons and splash screens.
4. **Build Android Bundle**: Run `npx cap sync` and then open the project in Android Studio to generate your `.aab` file.
5. **Google Play Console**: Create a developer account and upload your bundle for review.

## Features
- **PWA Ready**: Installable on home screens.
- **AI-Powered**: Real-time market analysis using Genkit.
- **iOS Inspired UI**: Smooth, dark-mode calculator interface.
