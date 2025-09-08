# QR Code Scanner & Generator

A modern, feature-rich QR code scanner and generator app built with React Native and Expo. This app provides a beautiful, intuitive interface for scanning and generating QR codes with advanced features like image preview, data analysis, and scan history.

## ✨ Features

### 🔍 QR Code Scanner
- **High-performance scanning** with real-time camera preview
- **Auto-focus** for quick and accurate scanning
- **Multiple barcode support** (QR codes, PDF417)
- **Beautiful scanner overlay** with corner guides
- **Permission handling** with user-friendly prompts

### 🎨 QR Code Generator
- **Personal information forms** (Name, Age, Email)
- **Real-time validation** with error messages
- **Instant QR code generation** using web API
- **Beautiful UI** with modern design principles
- **Keyboard-friendly** with proper handling

### 📱 Advanced Features
- **Image preview** for photo URLs in QR codes
- **Data analysis** with type detection and statistics
- **Scan history** with recent scans tracking
- **Action buttons** (Copy, Open Link, Save, Share)
- **Responsive design** for all screen sizes
- **Dark/Light theme** support

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
├── screens/            # Main app screens
│   ├── CameraScanner.tsx
│   ├── QRCodeGenerator.tsx
│   ├── ScannerHomeScreen.tsx
│   └── ScanResultDisplay.tsx
├── hooks/              # Custom React hooks
│   ├── useQRGenerator.ts
│   └── useCameraPermissions.ts
├── types/              # TypeScript type definitions
├── utils/              # Utility functions
├── constants/          # App constants and configuration
└── index.ts           # Main entry point
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator or Android Emulator (for testing)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/dev007pravesh/qrcodescanner.git
   cd qrcodescanner
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or
   expo start
   ```

4. **Run on device/simulator**
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app on your device

## 📱 Usage

### Scanning QR Codes
1. Open the app and navigate to the Scanner screen
2. Grant camera permissions when prompted
3. Point your camera at a QR code
4. The app will automatically detect and display results
5. View detailed information, images, and available actions

### Generating QR Codes
1. Navigate to the Generator screen
2. Fill in your personal information:
   - Full Name (required)
   - Age (1-120, required)
   - Email Address (valid format, required)
3. Tap "Generate QR" to create your QR code
4. View and share your generated QR code

## 🛠️ Technical Details

### Built With
- **React Native** - Cross-platform mobile development
- **Expo** - Development platform and tools
- **TypeScript** - Type-safe JavaScript
- **Expo Camera** - Camera functionality
- **Expo Barcode Scanner** - QR code scanning
- **Expo Media Library** - Image saving
- **React Hooks** - State management

### Key Dependencies
```json
{
  "expo": "~53.0.22",
  "expo-camera": "^16.1.11",
  "expo-barcode-scanner": "^13.0.1",
  "expo-media-library": "~17.1.7",
  "react": "19.0.0",
  "react-native": "0.79.6"
}
```

### Architecture
- **Component-based architecture** for maintainability
- **Custom hooks** for reusable logic
- **TypeScript interfaces** for type safety
- **Centralized constants** for configuration
- **Utility functions** for common operations

## 🎨 Design System

### Color Palette
- **Primary**: #007AFF (iOS Blue)
- **Secondary**: #4CAF50 (Success Green)
- **Accent**: #FF6B35 (Orange)
- **Background**: #FFFFFF (White)
- **Surface**: #F8F9FA (Light Gray)
- **Text**: #1A1A1A (Dark Gray)

### Typography
- **Headings**: Bold, 18-32px
- **Body**: Regular, 14-16px
- **Captions**: Medium, 12-14px

### Spacing
- **XS**: 4px
- **SM**: 8px
- **MD**: 16px
- **LG**: 24px
- **XL**: 32px

## 🔧 Configuration

### Environment Setup
The app uses Expo's managed workflow, so no additional native configuration is required.

### Permissions
- **Camera**: Required for QR code scanning
- **Media Library**: Required for saving images

### API Configuration
QR code generation uses the free QR Server API:
```
https://api.qrserver.com/v1/create-qr-code/
```

## 📦 Building for Production

### Android
```bash
expo build:android
```

### iOS
```bash
expo build:ios
```

### Web
```bash
expo build:web
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Pravesh Singh Chauhan**
- GitHub: [@dev007pravesh](https://github.com/dev007pravesh)
- Email: singh007pravesh@example.com

## 🙏 Acknowledgments

- Expo team for the amazing development platform
- React Native community for continuous support
- QR Server API for free QR code generation service

## 📱 Screenshots

*Add screenshots of your app here*

## 🐛 Known Issues

- None currently reported

## 🔮 Future Enhancements

- [ ] Batch QR code generation
- [ ] Custom QR code styling
- [ ] Export scan history
- [ ] Cloud sync functionality
- [ ] Advanced data parsing
- [ ] Offline mode support

---

**Made with ❤️ using React Native and Expo**