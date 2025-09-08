import React, { useState } from 'react';
import { Alert } from 'react-native';
import { CameraScanner, ScanResultDisplay, ScannerHomeScreen, QRCodeGenerator } from './src/screens';
import { ScanResult, ScanHistoryItem, AppScreen } from './src/types';
import { generateId } from './src/utils';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>('generator');
  const [scanned, setScanned] = useState(false);
  const [showScanner, setShowScanner] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [currentScanResult, setCurrentScanResult] = useState<ScanResult | null>(null);
  const [scanHistory, setScanHistory] = useState<ScanHistoryItem[]>([]);

  const handleScan = (result: ScanResult) => {
    setScanned(true);
    setCurrentScanResult(result);
    setShowScanner(false);
    
    // Add to scan history
    const newScanItem: ScanHistoryItem = {
      ...result,
      id: generateId()
    };
    setScanHistory(prev => [newScanItem, ...prev.slice(0, 9)]); // Keep last 10 scans
    
    // Show modal
    setShowModal(true);
  };

  const startScanning = () => {
    setCurrentScreen('scanner');
    setShowScanner(true);
    setScanned(false);
    setCurrentScanResult(null);
  };

  const navigateToScanner = () => {
    setCurrentScreen('scanner');
    setShowScanner(true);
    setScanned(false);
    setCurrentScanResult(null);
  };

  const navigateToGenerator = () => {
    setCurrentScreen('generator');
    setShowScanner(false);
    setScanned(false);
    setCurrentScanResult(null);
  };

  const closeModal = () => {
    setShowModal(false);
    setScanned(false);
  };

  const scanAgain = () => {
    setShowModal(false);
    setScanned(false);
    setCurrentScanResult(null);
    setShowScanner(true);
  };

  if (showScanner) {
    return (
      <CameraScanner
        onScan={handleScan}
        onClose={navigateToGenerator}
        scanned={scanned}
      />
    );
  }

  return (
    <>
      {currentScreen === 'generator' ? (
        <QRCodeGenerator onNavigateToScanner={navigateToScanner} />
      ) : (
        <ScannerHomeScreen
          onStartScanning={startScanning}
          onNavigateToGenerator={navigateToGenerator}
          lastScannedData={currentScanResult?.data}
        />
      )}
      
      <ScanResultDisplay
        visible={showModal}
        onClose={closeModal}
        onScanAgain={scanAgain}
        scanResult={currentScanResult}
        scanHistory={scanHistory}
      />
    </>
  );
}

