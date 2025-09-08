import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Alert,
  Modal,
  ScrollView,
  Linking,
  Clipboard,
  Image,
  ActivityIndicator,
  Share,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import * as MediaLibrary from 'expo-media-library';
import { ScanResultDisplayProps, ScanHistoryItem } from '../types';
import { isUrl, isImageUrl, getDataType, formatTimestamp } from '../utils';

const ScanResultDisplay: React.FC<ScanResultDisplayProps> = ({
  visible,
  onClose,
  onScanAgain,
  scanResult,
  scanHistory,
}) => {
  if (!visible || !scanResult) return null;

  const [imageLoading, setImageLoading] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [imageUri, setImageUri] = useState<string | null>(null);

  const { data: scannedData, type: scannedType } = scanResult;

  const copyToClipboard = async () => {
    await Clipboard.setString(scannedData);
    Alert.alert('Copied!', 'Data copied to clipboard');
  };

  const openLink = async () => {
    if (isUrl(scannedData)) {
      try {
        await Linking.openURL(scannedData);
      } catch (error) {
        Alert.alert('Error', 'Could not open the link');
      }
    } else {
      Alert.alert('Not a URL', 'This QR code does not contain a valid URL');
    }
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

  const dataType = getDataType(scannedData);

  // Load image if it's an image URL
  React.useEffect(() => {
    if (isUrl(scannedData) && isImageUrl(scannedData)) {
      loadImage(scannedData);
    } else {
      setImageUri(null);
      setImageLoading(false);
      setImageError(false);
    }
  }, [scannedData]);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalHeader}>
          <View style={styles.modalTitleContainer}>
            <Ionicons name="checkmark-circle" size={30} color="#4CAF50" />
            <Text style={styles.modalTitle}>QR Code Scanned!</Text>
          </View>
          <TouchableOpacity onPress={onClose} style={styles.modalCloseButton}>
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
                  {dataType === 'url' ? 'URL/Website' : 
                   dataType === 'image' ? 'Image/Photo URL' :
                   dataType === 'email' ? 'Email Address' :
                   dataType === 'number' ? 'Numeric Code' :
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
                <Text style={styles.analysisValue}>{formatTimestamp(scanResult.timestamp)}</Text>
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

            <TouchableOpacity style={[styles.actionButton, styles.scanAgainButton]} onPress={onScanAgain}>
              <Ionicons name="camera" size={20} color="white" />
              <Text style={styles.actionButtonText}>Scan Again</Text>
            </TouchableOpacity>
          </View>

          {/* Scan History */}
          {scanHistory.length > 0 && (
            <View style={styles.historyContainer}>
              <Text style={styles.historyTitle}>Recent Scans</Text>
              {scanHistory.slice(0, 3).map((item) => (
                <TouchableOpacity 
                  key={item.id} 
                  style={styles.historyItem}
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
      </View>
      <StatusBar style="dark" />
    </Modal>
  );
};

const styles = StyleSheet.create({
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
    borderRadius: 16,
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
    borderRadius: 16,
  },
  retryButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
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
    borderRadius: 16,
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
});

export default ScanResultDisplay;
