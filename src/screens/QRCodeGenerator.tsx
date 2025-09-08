import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Alert,
  Image,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';

interface QRCodeGeneratorProps {
  onNavigateToScanner: () => void;
}

interface UserData {
  name: string;
  age: string;
  email: string;
}

const QRCodeGenerator: React.FC<QRCodeGeneratorProps> = ({ onNavigateToScanner }) => {
  const [userData, setUserData] = useState<UserData>({
    name: '',
    age: '',
    email: '',
  });
  const [qrCodeUrl, setQrCodeUrl] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);

  const generateQRCode = async () => {
    // Validate inputs
    if (!userData.name.trim() || !userData.age.trim() || !userData.email.trim()) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(userData.email)) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }

    // Validate age
    const age = parseInt(userData.age);
    if (isNaN(age) || age < 1 || age > 120) {
      Alert.alert('Error', 'Please enter a valid age (1-120)');
      return;
    }

    setIsGenerating(true);

    try {
      // Create JSON data
      const data = {
        name: userData.name.trim(),
        age: age,
        email: userData.email.trim(),
        timestamp: new Date().toISOString(),
      };

      // Use QR Server API to generate QR code
      const qrData = encodeURIComponent(JSON.stringify(data));
      const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${qrData}`;
      
      setQrCodeUrl(qrUrl);
    } catch (error) {
      Alert.alert('Error', 'Failed to generate QR code');
    } finally {
      setIsGenerating(false);
    }
  };

  const clearForm = () => {
    setUserData({ name: '', age: '', email: '' });
    setQrCodeUrl('');
  };

  const copyData = () => {
    if (qrCodeUrl) {
      const data = {
        name: userData.name,
        age: userData.age,
        email: userData.email,
      };
      // You can implement clipboard functionality here if needed
      Alert.alert('Data', JSON.stringify(data, null, 2));
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <ScrollView 
          style={styles.scrollView} 
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}
        >
        {/* Header with gradient background */}
        <View style={styles.header}>
          <View style={styles.headerIconContainer}>
            <Ionicons name="qr-code" size={50} color="#007AFF" />
          </View>
          <Text style={styles.title}>QR Generator</Text>
          <Text style={styles.subtitle}>Create personalized QR codes instantly</Text>
        </View>

        {/* Form Section */}
        <View style={styles.formContainer}>
          <View style={styles.formHeader}>
            <Ionicons name="person-circle" size={24} color="#007AFF" />
            <Text style={styles.formTitle}>Personal Information</Text>
          </View>
          
          <View style={styles.inputGroup}>
            <View style={styles.labelContainer}>
              <Ionicons name="person" size={16} color="#666" />
              <Text style={styles.label}>Full Name</Text>
            </View>
            <TextInput
              style={styles.input}
              placeholder="Enter your full name"
              placeholderTextColor="#999"
              value={userData.name}
              onChangeText={(text) => setUserData({ ...userData, name: text })}
              autoCapitalize="words"
            />
          </View>

          <View style={styles.inputGroup}>
            <View style={styles.labelContainer}>
              <Ionicons name="calendar" size={16} color="#666" />
              <Text style={styles.label}>Age</Text>
            </View>
            <TextInput
              style={styles.input}
              placeholder="Enter your age"
              placeholderTextColor="#999"
              value={userData.age}
              onChangeText={(text) => setUserData({ ...userData, age: text })}
              keyboardType="numeric"
              maxLength={3}
            />
          </View>

          <View style={styles.inputGroup}>
            <View style={styles.labelContainer}>
              <Ionicons name="mail" size={16} color="#666" />
              <Text style={styles.label}>Email Address</Text>
            </View>
            <TextInput
              style={styles.input}
              placeholder="Enter your email address"
              placeholderTextColor="#999"
              value={userData.email}
              onChangeText={(text) => setUserData({ ...userData, email: text })}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.generateButton} onPress={generateQRCode}>
              <View style={styles.buttonContent}>
                <Ionicons name="qr-code" size={22} color="white" />
                <Text style={styles.generateButtonText}>Generate QR</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={styles.clearButton} onPress={clearForm}>
              <View style={styles.buttonContent}>
                <Ionicons name="refresh" size={20} color="#666" />
                <Text style={styles.clearButtonText}>Clear All</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Loading State */}
        {isGenerating && (
          <View style={styles.loadingContainer}>
            <View style={styles.loadingCard}>
              <ActivityIndicator size="large" color="#007AFF" />
              <Text style={styles.loadingText}>Generating your QR code...</Text>
              <Text style={styles.loadingSubtext}>This may take a moment</Text>
            </View>
          </View>
        )}

        {/* QR Code Display */}
        {qrCodeUrl && !isGenerating && (
          <View style={styles.qrContainer}>
            <View style={styles.qrHeader}>
              <Ionicons name="checkmark-circle" size={24} color="#4CAF50" />
              <Text style={styles.qrTitle}>Your QR Code is Ready!</Text>
            </View>
            
            <View style={styles.qrCodeWrapper}>
              <View style={styles.qrCodeContainer}>
                <Image source={{ uri: qrCodeUrl }} style={styles.qrCode} />
                <View style={styles.qrOverlay}>
                  <Ionicons name="qr-code" size={40} color="rgba(0, 122, 255, 0.1)" />
                </View>
              </View>
            </View>

            <View style={styles.qrInfo}>
              <Text style={styles.qrInfoText}>Contains: {userData.name}, Age {userData.age}, {userData.email}</Text>
            </View>

          </View>
        )}

        {/* Navigation Section */}
        <View style={styles.navigationContainer}>
          <TouchableOpacity style={styles.scannerButton} onPress={onNavigateToScanner}>
            <View style={styles.scannerButtonContent}>
              <Ionicons name="camera" size={24} color="white" />
              <Text style={styles.scannerButtonText}>Go to Scanner</Text>
              <Ionicons name="arrow-forward" size={20} color="white" />
            </View>
          </TouchableOpacity>
        </View>
        </ScrollView>
      </KeyboardAvoidingView>
      <StatusBar style="dark" />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  header: {
    backgroundColor: 'white',
    paddingTop: 60,
    paddingBottom: 40,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  headerIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#f0f8ff',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    fontWeight: '500',
  },
  formContainer: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginTop: 0,
    marginBottom: 20,
    borderRadius: 20,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  formHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  formTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginLeft: 12,
  },
  inputGroup: {
    marginBottom: 20,
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginLeft: 8,
  },
  input: {
    borderWidth: 2,
    borderColor: '#e8ecf0',
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 16,
    fontSize: 16,
    backgroundColor: '#f8f9fa',
    color: '#333',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  generateButton: {
    flex: 1,
    backgroundColor: '#007AFF',
    borderRadius: 16,
    marginRight: 12,
  },
  clearButton: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    borderRadius: 16,
    marginLeft: 12,
    borderWidth: 2,
    borderColor: '#e8ecf0',
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
  },
  generateButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
    marginLeft: 8,
  },
  clearButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  loadingContainer: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  loadingCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
  loadingSubtext: {
    marginTop: 8,
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  qrContainer: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  qrHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  qrTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginLeft: 12,
  },
  qrCodeWrapper: {
    marginBottom: 20,
  },
  qrCodeContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#e8ecf0',
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  qrCode: {
    width: 260,
    height: 260,
  },
  qrOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    pointerEvents: 'none',
  },
  qrInfo: {
    backgroundColor: '#f0f8ff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    marginBottom: 20,
    width: '100%',
  },
  qrInfoText: {
    fontSize: 14,
    color: '#007AFF',
    textAlign: 'center',
    fontWeight: '500',
  },
  navigationContainer: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  scannerButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 16,
    shadowColor: '#4CAF50',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  scannerButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
  },
  scannerButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
    marginHorizontal: 12,
  },
});

export default QRCodeGenerator;
