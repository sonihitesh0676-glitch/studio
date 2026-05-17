# GloboRate Pro - Mobile Publishing & Access Guide

GloboRate Pro is a high-performance currency terminal designed for both the open web and native mobile environments.

## 📱 Option 1: Quick Install (PWA)
The fastest way to get GloboRate on your phone is to install it as a Progressive Web App. No App Store is required.

### iOS (Safari)
1. Open the app URL in **Safari**.
2. Tap the **Share** button (the square with an arrow pointing up).
3. Scroll down and tap **"Add to Home Screen"**.

### Android (Chrome)
1. Open the app URL in **Chrome**.
2. Tap the **three dots menu** (⋮) in the top right.
3. Tap **"Install app"**.

---

## 🚀 Option 2: Publishing to the Google Play Store
This app is pre-configured with **Capacitor 6** for native Android deployment.

### 1. Build the Static Assets
First, generate the production-ready static files:
```bash
npm run build
```

### 2. Synchronize with Android
Sync the built web assets into the Android native project:
```bash
npm run cap-sync
```

### 3. Build the APK/Bundle
Launch Android Studio to compile your release:
```bash
npm run android
```
- In Android Studio, select **Build > Generate Signed Bundle / APK**.
- Follow the wizard to create a production `.aab` file.
- Upload the resulting file to the **Google Play Console**.

---

## Technical Stack
- **Framework**: Next.js 15 (App Router)
- **Native Bridge**: Capacitor 6
- **AI Engine**: Genkit + Gemini 2.5
- **Styling**: Tailwind CSS + ShadCN UI
- **PWA**: Configured with `manifest.json` and Apple-specific meta tags.
