export interface ScanResult {
  data: string;
  type: string;
  timestamp: Date;
}

export interface ScanHistoryItem extends ScanResult {
  id: string;
}

export type DataType = 'url' | 'email' | 'number' | 'text' | 'image';

export interface QRScannerProps {
  onScan: (result: ScanResult) => void;
  onClose: () => void;
  scanned: boolean;
}

export interface ScanResultModalProps {
  visible: boolean;
  onClose: () => void;
  onScanAgain: () => void;
  scanResult: ScanResult | null;
  scanHistory: ScanHistoryItem[];
}

export interface HomeScreenProps {
  onStartScanning: () => void;
  onNavigateToGenerator: () => void;
  lastScannedData?: string;
}

export interface QRGeneratorProps {
  onNavigateToScanner: () => void;
}

export type AppScreen = 'generator' | 'scanner';
