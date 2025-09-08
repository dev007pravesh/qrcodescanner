import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { ScannerHomeScreenProps } from '../types';

const ScannerHomeScreen: React.FC<ScannerHomeScreenProps> = ({ onStartScanning, onNavigateToGenerator, lastScannedData }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.mainContainer}>
        <View style={styles.header}>
          <Ionicons name="qr-code-outline" size={60} color="#007AFF" />
          <Text style={styles.title}>QR Code Scanner</Text>
          <Text style={styles.subtitle}>Scan any QR code quickly and easily</Text>
        </View>

        {lastScannedData ? (
          <View style={styles.resultContainer}>
            <Text style={styles.resultTitle}>Last Scanned:</Text>
            <View style={styles.resultBox}>
              <Text style={styles.resultText}>{lastScannedData}</Text>
            </View>
          </View>
        ) : null}

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.scanButton} onPress={onStartScanning}>
            <Ionicons name="camera" size={24} color="white" />
            <Text style={styles.buttonText}>Start Scanning</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.generateButton} onPress={onNavigateToGenerator}>
            <Ionicons name="qr-code" size={24} color="white" />
            <Text style={styles.buttonText}>Generate QR</Text>
          </TouchableOpacity>
        </View>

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
      <StatusBar style="dark" />
    </SafeAreaView>
  );
};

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
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    maxWidth: 400,
    marginBottom: 40,
    gap: 16,
  },
  scanButton: {
    flex: 1,
    backgroundColor: '#007AFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 16,
  },
  generateButton: {
    flex: 1,
    backgroundColor: '#34C759',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 16,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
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
});

export default ScannerHomeScreen;
