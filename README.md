# Next.js + Capacitor Mobile App

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app) and configured with [Capacitor](https://capacitorjs.com) for mobile development.

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ 
- Android Studio (for Android development)
- Java Development Kit (JDK) 11+

### Installation

1. Clone the repository:
```bash
git clone https://github.com/HugoOliveiraThor/nextjs-capacitor.git
cd nextjs-capacitor
```

2. Install dependencies:
```bash
npm install
```

3. Add Capacitor Android platform:
```bash
npm i @capacitor/android
npx cap add android
```

## 💻 Web Development

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## 📱 Mobile Development

### Build and Sync

Before running on mobile, build the Next.js app and sync with Capacitor:

```bash
npm run build
npx cap sync
```

### Run on Android

#### Option 1: Using Android Studio
```bash
npx cap open android
```
Then click the "Run" button in Android Studio.

#### Option 2: Direct to device
```bash
npx cap run android
```

### Generate APK

1. Build and sync the project:
```bash
npm run build && npx cap sync
```

2. Open Android Studio:
```bash
npx cap open android
```

3. In Android Studio:
   - **Build** → **Build Bundle(s) / APK(s)** → **Build APK(s)**
   - Click "locate" when build completes
   - APK will be in: `android/app/build/outputs/apk/debug/app-debug.apk`

## 🔧 Configuration

### Capacitor Config

The app is configured in `capacitor.config.ts`:

```typescript
import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.test.nextjscapacitorapp',
  appName: 'nextjs-capacitor-testing',
  webDir: 'out',
  server: {
    androidScheme: 'https'
  }
};

export config;
```

### Next.js Config

The project uses static export for Capacitor compatibility (`next.config.js`):

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true
  }
}

module.exports = nextConfig
```

## 📋 Available Scripts

```bash
# Web development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server

# Mobile development
npm run build && npx cap sync    # Build and sync to mobile
npx cap open android             # Open in Android Studio
npx cap run android              # Run directly on device
```

## 🛠️ Technologies

- **Frontend**: [Next.js](https://nextjs.org) with TypeScript
- **Mobile**: [Capacitor](https://capacitorjs.com)
- **Styling**: CSS Modules
- **Font**: [Geist](https://vercel.com/font) - optimized font family

## 📱 Device Setup

### Android Device

1. Enable Developer Options:
   - Go to **Settings** → **About phone**
   - Tap **Build number** 7 times

2. Enable USB Debugging:
   - **Settings** → **Developer options**
   - Enable **USB debugging**

3. Connect via USB or WiFi:
   - **USB**: Connect cable and authorize computer
   - **WiFi**: Enable **Wireless debugging** in Developer options

## 📚 Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.
- [Capacitor Documentation](https://capacitorjs.com/docs) - learn about Capacitor mobile development.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## 🚀 Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

### Mobile Deployment

For Android Play Store deployment:

1. Generate signed APK/Bundle in Android Studio
2. Follow [Google Play Console](https://play.google.com/console) guidelines
3. Upload and publish your app

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.