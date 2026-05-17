# GloboRate Pro - Publishing Guide

GloboRate Pro is designed to be published as a native app for the Google Play Store and Apple App Store using **Capacitor**.

## 🚀 How to build for the Google Play Store

Follow these exact steps to generate your Android package:

1.  **Build the Project**: Generate the static web assets.
    ```bash
    npm run build
    ```
2.  **Initialize Android**: (Already pre-configured in this repository).
    ```bash
    npx cap add android
    ```
3.  **Sync Changes**: Copy the built web code into the Android project.
    ```bash
    npm run cap-sync
    ```
4.  **Open in Android Studio**: Launch the native project to compile the `.aab` or `.apk`.
    ```bash
    npm run android
    ```
5.  **Final Step**: In Android Studio, go to **Build > Generate Signed Bundle / APK** and follow the prompts to create your production file for the Google Play Console.

---

## 📱 How to install as a PWA (No Store Required)

If you don't want to use the Play Store, you can install the app directly:

### iOS (Safari)
1. Open this website in **Safari**.
2. Tap the **Share** button.
3. Select **"Add to Home Screen"**.

### Android (Chrome)
1. Open this website in **Chrome**.
2. Tap the **three dots menu** (⋮).
3. Tap **"Install app"**.

---

## Technical Stack
- **Framework**: Next.js 15 (App Router)
- **Native Bridge**: Capacitor 6
- **AI Engine**: Genkit + Gemini 2.5
- **Styling**: Tailwind CSS + ShadCN UI
