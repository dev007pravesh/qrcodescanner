# QR Code Scanner

A modern, responsive QR code scanner app built with React Native and Expo.

## Features

- 📱 **Modern UI**: Clean, intuitive interface with smooth animations
- 🔍 **Fast Scanning**: Quick and accurate QR code detection
- 📷 **Camera Integration**: Uses device camera with proper permissions
- 🎯 **Auto-focus**: Automatically focuses on QR codes for better scanning
- 🔒 **Secure**: No data is stored or transmitted
- 📱 **Cross-platform**: Works on iOS and Android
- ⚡ **Real-time**: Instant scanning with live camera preview

## Screenshots

The app features:
- Welcome screen with app branding
- Camera permission request screen
- Full-screen camera view with scanning overlay
- QR code detection frame with corner indicators
- Results display with scan again option

## Installation

1. Clone or download this project
2. Navigate to the project directory:
   ```bash
   cd QRcode-scanner
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm start
   ```

## Usage

1. **Grant Camera Permission**: When you first open the app, you'll be prompted to grant camera access
2. **Start Scanning**: Tap the "Start Scanning" button to open the camera
3. **Position QR Code**: Hold your device steady and position the QR code within the scanning frame
4. **View Results**: Once scanned, the app will display the QR code data and offer options to scan again

## Technical Details

### Dependencies

- `expo-camera`: Camera functionality and QR code scanning
- `@expo/vector-icons`: Icon library for UI elements
- `expo-permissions`: Camera permission handling

### Supported QR Code Types

- QR codes
- PDF417 barcodes

### Permissions

- **iOS**: Camera access (NSCameraUsageDescription)
- **Android**: Camera permission

## Development

This project was created using:
- React Native with Expo
- TypeScript for type safety
- Modern React hooks (useState, useEffect)
- Expo Camera API for QR scanning

## Building for Production

To build the app for production:

```bash
# For iOS
expo build:ios

# For Android
expo build:android
```

## License

This project is open source and available under the MIT License.
# qrcodescanner
