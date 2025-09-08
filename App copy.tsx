import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert, Dimensions, SafeAreaView, Modal, ScrollView, Linking, Clipboard, Image, ActivityIndicator, Share } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import * as MediaLibrary from 'expo-media-library';

const { width, height } = Dimensions.get('window');

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [scannedData, setScannedData] = useState<string>('');
  const [scannedType, setScannedType] = useState<string>('');
  const [showScanner, setShowScanner] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [scanHistory, setScanHistory] = useState<Array<{data: string, type: string, timestamp: Date}>>([]);
  const [imageLoading, setImageLoading] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [imageUri, setImageUri] = useState<string | null>(null);

  useEffect(() => {
    if (permission && !permission.granted) {
      requestPermission();
    }
  }, [permission, requestPermission]);

  const handleBarCodeScanned = ({ type, data }: { type: string; data: string }) => {
    setScanned(true);
    setScannedData(data);
    setScannedType(type);
    setShowScanner(false);
    
    // Add to scan history
    const newScan = {
      data,
      type,
      timestamp: new Date()
    };
    setScanHistory(prev => [newScan, ...prev.slice(0, 9)]); // Keep last 10 scans
    
    // Load image if it's an image URL
    if (isUrl(data) && isImageUrl(data)) {
      loadImage(data);
    } else {
      setImageUri(null);
      setImageLoading(false);
      setImageError(false);
    }
    
    // Show modal instead of alert
    setShowModal(true);
  };

  const startScanning = () => {
    if (!permission?.granted) {
      Alert.alert('Permission Required', 'Camera permission is required to scan QR codes.');
      return;
    }
    setShowScanner(true);
    setScanned(false);
    setScannedData('');
    setScannedType('');
  };

  const copyToClipboard = async () => {
    await Clipboard.setString(scannedData);
    Alert.alert('Copied!', 'Data copied to clipboard');
  };

  const openLink = async () => {
    if (scannedData.startsWith('http://') || scannedData.startsWith('https://')) {
      try {
        await Linking.openURL(scannedData);
      } catch (error) {
        Alert.alert('Error', 'Could not open the link');
      }
    } else {
      Alert.alert('Not a URL', 'This QR code does not contain a valid URL');
    }
  };

  const isUrl = (text: string) => {
    return text.startsWith('http://') || text.startsWith('https://');
  };

  const isImageUrl = (url: string) => {
    const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.webp', '.svg'];
    const lowerUrl = url.toLowerCase();
    return imageExtensions.some(ext => lowerUrl.includes(ext)) || 
           lowerUrl.includes('image') || 
           lowerUrl.includes('photo') ||
           lowerUrl.includes('picture');
  };

  const formatTimestamp = (date: Date) => {
    return date.toLocaleString();
  };

  const loadImage = async (url: string) => {
    if (!isImageUrl(url)) return;
    
    setImageLoading(true);
    setImageError(false);
    setImageUri(url);
  };

  const saveImageToGallery = async () => {
    if (!imageUri) return;
    
    try {
      const { status } = await MediaLibrary.requestPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Required', 'Please grant photo library access to save images.');
        return;
      }

      const asset = await MediaLibrary.createAssetAsync(imageUri);
      Alert.alert('Success!', 'Image saved to gallery');
    } catch (error) {
      Alert.alert('Error', 'Failed to save image to gallery');
    }
  };

  const shareImage = async () => {
    if (!imageUri) return;
    
    try {
      await Share.share({
        url: imageUri,
        message: `Check out this image from QR code: ${imageUri}`,
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to share image');
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setScanned(false);
  };

  const scanAgain = () => {
    setShowModal(false);
    setScanned(false);
    setScannedData('');
    setScannedType('');
    setShowScanner(true);
  };

  if (!permission) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.text}>Requesting camera permission...</Text>
      </SafeAreaView>
    );
  }

  if (!permission.granted) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.permissionContainer}>
          <Ionicons name="camera-outline" size={80} color="#666" />
          <Text style={styles.permissionText}>Camera permission is required</Text>
          <Text style={styles.permissionSubtext}>Please grant camera access to scan QR codes</Text>
          <TouchableOpacity style={styles.permissionButton} onPress={requestPermission}>
            <Text style={styles.permissionButtonText}>Grant Permission</Text>
          </TouchableOpacity>
        </View>
        <StatusBar style="dark" />
      </SafeAreaView>
    );
  }

  if (showScanner) {
    return (
      <View style={styles.container}>
        <CameraView
          style={styles.camera}
          facing="back"
          onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
          barcodeScannerSettings={{
            barcodeTypes: ['qr', 'pdf417'],
          }}
        />
        
        {/* Overlay positioned absolutely */}
        <View style={styles.scannerOverlay}>
          <View style={styles.scannerHeader}>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setShowScanner(false)}
            >
              <Ionicons name="close" size={30} color="white" />
            </TouchableOpacity>
          </View>
          
          <View style={styles.scannerArea}>
            <View style={styles.scannerFrame}>
              <View style={[styles.corner, styles.topLeft]} />
              <View style={[styles.corner, styles.topRight]} />
              <View style={[styles.corner, styles.bottomLeft]} />
              <View style={[styles.corner, styles.bottomRight]} />
            </View>
          </View>
          
          <View style={styles.scannerFooter}>
            <Text style={styles.scannerText}>Position QR code within the frame</Text>
            <Text style={styles.scannerSubtext}>Hold steady for best results</Text>
          </View>
        </View>
        
        <StatusBar style="light" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.mainContainer}>
        <View style={styles.header}>
          <Ionicons name="qr-code-outline" size={60} color="#007AFF" />
          <Text style={styles.title}>QR Code Scanner</Text>
          <Text style={styles.subtitle}>Scan any QR code quickly and easily</Text>
        </View>

        {scannedData ? (
          <View style={styles.resultContainer}>
            <Text style={styles.resultTitle}>Last Scanned:</Text>
            <View style={styles.resultBox}>
              <Text style={styles.resultText}>{scannedData}</Text>
            </View>
          </View>
        ) : null}

        <TouchableOpacity style={styles.scanButton} onPress={startScanning}>
          <Ionicons name="camera" size={30} color="white" />
          <Text style={styles.scanButtonText}>Start Scanning</Text>
        </TouchableOpacity>

        <View style={styles.features}>
          <View style={styles.feature}>
            <Ionicons name="flash" size={24} color="#007AFF" />
            <Text style={styles.featureText}>Auto-focus</Text>
          </View>
          <View style={styles.feature}>
            <Ionicons name="speedometer" size={24} color="#007AFF" />
            <Text style={styles.featureText}>Fast scanning</Text>
          </View>
          <View style={styles.feature}>
            <Ionicons name="shield-checkmark" size={24} color="#007AFF" />
            <Text style={styles.featureText}>Secure</Text>
          </View>
        </View>
      </View>
      
      {/* Impressive Modal for QR Code Results */}
      <Modal
        visible={showModal}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={closeModal}
      >
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <View style={styles.modalTitleContainer}>
              <Ionicons name="checkmark-circle" size={30} color="#4CAF50" />
              <Text style={styles.modalTitle}>QR Code Scanned!</Text>
            </View>
            <TouchableOpacity onPress={closeModal} style={styles.modalCloseButton}>
              <Ionicons name="close" size={24} color="#666" />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalContent} showsVerticalScrollIndicator={false}>
            {/* QR Code Type Badge */}
            <View style={styles.typeBadge}>
              <Ionicons name="qr-code" size={16} color="white" />
              <Text style={styles.typeText}>{scannedType.toUpperCase()}</Text>
            </View>

            {/* Scanned Data */}
            <View style={styles.dataContainer}>
              <Text style={styles.dataLabel}>Scanned Data:</Text>
              <View style={styles.dataBox}>
                <Text style={styles.dataText} selectable={true}>
                  {scannedData}
                </Text>
              </View>
            </View>

            {/* Image Preview Section */}
            {isUrl(scannedData) && isImageUrl(scannedData) && (
              <View style={styles.imageContainer}>
                <Text style={styles.imageLabel}>Image Preview:</Text>
                <View style={styles.imagePreviewContainer}>
                  {imageLoading && (
                    <View style={styles.imageLoadingContainer}>
                      <ActivityIndicator size="large" color="#007AFF" />
                      <Text style={styles.imageLoadingText}>Loading image...</Text>
                    </View>
                  )}
                  
                  {imageError && (
                    <View style={styles.imageErrorContainer}>
                      <Ionicons name="image-outline" size={48} color="#ccc" />
                      <Text style={styles.imageErrorText}>Failed to load image</Text>
                      <TouchableOpacity 
                        style={styles.retryButton} 
                        onPress={() => loadImage(scannedData)}
                      >
                        <Text style={styles.retryButtonText}>Retry</Text>
                      </TouchableOpacity>
                    </View>
                  )}
                  
                  {imageUri && !imageLoading && !imageError && (
                    <Image
                      source={{ uri: imageUri }}
                      style={styles.imagePreview}
                      onLoadStart={() => setImageLoading(true)}
                      onLoadEnd={() => setImageLoading(false)}
                      onError={() => {
                        setImageError(true);
                        setImageLoading(false);
                      }}
                      resizeMode="contain"
                    />
                  )}
                </View>
              </View>
            )}

            {/* Data Analysis */}
            <View style={styles.analysisContainer}>
              <Text style={styles.analysisTitle}>Data Analysis</Text>
              
              <View style={styles.analysisItem}>
                <Ionicons name="information-circle" size={20} color="#007AFF" />
                <View style={styles.analysisTextContainer}>
                  <Text style={styles.analysisLabel}>Data Type:</Text>
                  <Text style={styles.analysisValue}>
                    {isUrl(scannedData) ? 
                      (isImageUrl(scannedData) ? 'Image/Photo URL' : 'URL/Website') : 
                     scannedData.includes('@') ? 'Email Address' :
                     /^\d+$/.test(scannedData) ? 'Numeric Code' :
                     'Text/Other'}
                  </Text>
                </View>
              </View>

              <View style={styles.analysisItem}>
                <Ionicons name="stats-chart" size={20} color="#007AFF" />
                <View style={styles.analysisTextContainer}>
                  <Text style={styles.analysisLabel}>Length:</Text>
                  <Text style={styles.analysisValue}>{scannedData.length} characters</Text>
                </View>
              </View>

              <View style={styles.analysisItem}>
                <Ionicons name="time" size={20} color="#007AFF" />
                <View style={styles.analysisTextContainer}>
                  <Text style={styles.analysisLabel}>Scanned at:</Text>
                  <Text style={styles.analysisValue}>{formatTimestamp(new Date())}</Text>
                </View>
              </View>
            </View>

            {/* Action Buttons */}
            <View style={styles.actionButtons}>
              <TouchableOpacity style={styles.actionButton} onPress={copyToClipboard}>
                <Ionicons name="copy" size={20} color="white" />
                <Text style={styles.actionButtonText}>Copy</Text>
              </TouchableOpacity>

              {isUrl(scannedData) && (
                <TouchableOpacity style={[styles.actionButton, styles.openButton]} onPress={openLink}>
                  <Ionicons name="open" size={20} color="white" />
                  <Text style={styles.actionButtonText}>Open Link</Text>
                </TouchableOpacity>
              )}

              {/* Photo-specific actions */}
              {isUrl(scannedData) && isImageUrl(scannedData) && imageUri && !imageLoading && !imageError && (
                <>
                  <TouchableOpacity style={[styles.actionButton, styles.saveButton]} onPress={saveImageToGallery}>
                    <Ionicons name="download" size={20} color="white" />
                    <Text style={styles.actionButtonText}>Save</Text>
                  </TouchableOpacity>

                  <TouchableOpacity style={[styles.actionButton, styles.shareButton]} onPress={shareImage}>
                    <Ionicons name="share" size={20} color="white" />
                    <Text style={styles.actionButtonText}>Share</Text>
                  </TouchableOpacity>
                </>
              )}

              <TouchableOpacity style={[styles.actionButton, styles.scanAgainButton]} onPress={scanAgain}>
                <Ionicons name="camera" size={20} color="white" />
                <Text style={styles.actionButtonText}>Scan Again</Text>
              </TouchableOpacity>
            </View>

            {/* Scan History */}
            {scanHistory.length > 0 && (
              <View style={styles.historyContainer}>
                <Text style={styles.historyTitle}>Recent Scans</Text>
                {scanHistory.slice(0, 3).map((item, index) => (
                  <TouchableOpacity 
                    key={index} 
                    style={styles.historyItem}
                    onPress={() => {
                      setScannedData(item.data);
                      setScannedType(item.type);
                    }}
                  >
                    <View style={styles.historyItemLeft}>
                      <Ionicons name="qr-code" size={16} color="#666" />
                      <Text style={styles.historyData} numberOfLines={1}>
                        {item.data.length > 30 ? item.data.substring(0, 30) + '...' : item.data}
                      </Text>
                    </View>
                    <Text style={styles.historyTime}>
                      {formatTimestamp(item.timestamp)}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </ScrollView>
        </SafeAreaView>
      </Modal>

      <StatusBar style="dark" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  mainContainer: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginTop: 16,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 8,
    textAlign: 'center',
  },
  scanButton: {
    backgroundColor: '#007AFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 25,
    marginBottom: 40,
    shadowColor: '#007AFF',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  scanButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 12,
  },
  features: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    maxWidth: 300,
  },
  feature: {
    alignItems: 'center',
  },
  featureText: {
    fontSize: 12,
    color: '#666',
    marginTop: 8,
  },
  camera: {
    flex: 1,
  },
  scannerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  scannerHeader: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  closeButton: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 20,
    padding: 8,
  },
  scannerArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scannerFrame: {
    width: 250,
    height: 250,
    position: 'relative',
  },
  corner: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderColor: '#007AFF',
    borderWidth: 4,
  },
  topLeft: {
    top: 0,
    left: 0,
    borderRightWidth: 0,
    borderBottomWidth: 0,
  },
  topRight: {
    top: 0,
    right: 0,
    borderLeftWidth: 0,
    borderBottomWidth: 0,
  },
  bottomLeft: {
    bottom: 0,
    left: 0,
    borderRightWidth: 0,
    borderTopWidth: 0,
  },
  bottomRight: {
    bottom: 0,
    right: 0,
    borderLeftWidth: 0,
    borderTopWidth: 0,
  },
  scannerFooter: {
    paddingBottom: 50,
    alignItems: 'center',
  },
  scannerText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  scannerSubtext: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
  },
  permissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  permissionText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1a1a1a',
    marginTop: 20,
    textAlign: 'center',
  },
  permissionSubtext: {
    fontSize: 16,
    color: '#666',
    marginTop: 8,
    textAlign: 'center',
    marginBottom: 30,
  },
  permissionButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 25,
  },
  permissionButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  resultContainer: {
    width: '100%',
    marginBottom: 30,
  },
  resultTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 12,
  },
  resultBox: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e1e5e9',
  },
  resultText: {
    fontSize: 14,
    color: '#333',
    fontFamily: 'monospace',
  },
  text: {
    fontSize: 16,
    color: '#666',
  },
  // Modal Styles
  modalContainer: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e1e5e9',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  modalTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginLeft: 8,
  },
  modalCloseButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
  },
  modalContent: {
    flex: 1,
    padding: 20,
  },
  typeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#007AFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: 'flex-start',
    marginBottom: 20,
  },
  typeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 6,
  },
  dataContainer: {
    marginBottom: 24,
  },
  dataLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  dataBox: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e1e5e9',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  dataText: {
    fontSize: 14,
    color: '#333',
    fontFamily: 'monospace',
    lineHeight: 20,
  },
  analysisContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  analysisTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 16,
  },
  analysisItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  analysisTextContainer: {
    marginLeft: 12,
    flex: 1,
  },
  analysisLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  analysisValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  actionButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    backgroundColor: '#007AFF',
    marginBottom: 12,
    minWidth: '30%',
    justifyContent: 'center',
    shadowColor: '#007AFF',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  openButton: {
    backgroundColor: '#4CAF50',
    shadowColor: '#4CAF50',
  },
  scanAgainButton: {
    backgroundColor: '#FF6B35',
    shadowColor: '#FF6B35',
  },
  saveButton: {
    backgroundColor: '#9C27B0',
    shadowColor: '#9C27B0',
  },
  shareButton: {
    backgroundColor: '#FF9800',
    shadowColor: '#FF9800',
  },
  actionButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
  historyContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  historyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 16,
  },
  historyItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  historyItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  historyData: {
    fontSize: 14,
    color: '#333',
    marginLeft: 8,
    flex: 1,
  },
  historyTime: {
    fontSize: 12,
    color: '#666',
  },
  // Image Preview Styles
  imageContainer: {
    marginBottom: 24,
  },
  imageLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 12,
  },
  imagePreviewContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 200,
    borderWidth: 1,
    borderColor: '#e1e5e9',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  imagePreview: {
    width: '100%',
    height: 200,
    borderRadius: 8,
  },
  imageLoadingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  imageLoadingText: {
    marginTop: 12,
    fontSize: 14,
    color: '#666',
  },
  imageErrorContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  imageErrorText: {
    marginTop: 12,
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  retryButton: {
    marginTop: 12,
    backgroundColor: '#007AFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  retryButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
});
