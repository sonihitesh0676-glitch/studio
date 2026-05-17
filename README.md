# GloboRate Pro - Deployment Guide

This app is a high-performance Progressive Web App (PWA). You can install it directly on your mobile device or publish it to app stores.

## 📱 How to install on your mobile (PWA)

No App Store download is required to use GloboRate Pro on your phone:

### iOS (Safari)
1. Open this website in **Safari**.
2. Tap the **Share** button (square with arrow up).
3. Scroll down and select **"Add to Home Screen"**.
4. Tap **Add**. The app icon will appear on your home screen.

### Android (Chrome)
1. Open this website in **Chrome**.
2. Tap the **three dots menu** (⋮) in the top right.
3. Tap **"Install app"** or **"Add to Home Screen"**.
4. Confirm the installation.

---

## 🚀 How to publish to the Google Play Store

If you want a dedicated listing in the Play Store, follow these steps:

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
