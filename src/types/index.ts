export interface ScanResult {
  data: string;
  type: string;
  timestamp: Date;
}

export interface ScanHistoryItem extends ScanResult {
  id: string;
}

export type DataType = 'url' | 'email' | 'number' | 'text' | 'image';

export interface CameraScannerProps {
  onScan: (result: ScanResult) => void;
  onClose: () => void;
  scanned: boolean;
}

export interface ScanResultDisplayProps {
  visible: boolean;
  onClose: () => void;
  onScanAgain: () => void;
  scanResult: ScanResult | null;
  scanHistory: ScanHistoryItem[];
}

export interface ScannerHomeScreenProps {
  onStartScanning: () => void;
  onNavigateToGenerator: () => void;
  lastScannedData?: string | undefined;
}

export interface QRCodeGeneratorProps {
  onNavigateToScanner: () => void;
}

export type AppScreen = 'generator' | 'scanner';
