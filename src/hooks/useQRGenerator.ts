import { useState } from 'react';
import { Alert } from 'react-native';
import { QR_CONFIG } from '../constants';

export interface UserData {
  name: string;
  age: string;
  email: string;
}

export const useQRGenerator = () => {
  const [userData, setUserData] = useState<UserData>({
    name: '',
    age: '',
    email: '',
  });
  const [qrCodeUrl, setQrCodeUrl] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);

  const generateQRCode = async () => {
    // Validation
    if (!userData.name.trim()) {
      Alert.alert('Validation Error', 'Please enter your name');
      return;
    }
    if (!userData.age.trim()) {
      Alert.alert('Validation Error', 'Please enter your age');
      return;
    }
    if (!userData.email.trim()) {
      Alert.alert('Validation Error', 'Please enter your email');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(userData.email)) {
      Alert.alert('Validation Error', 'Please enter a valid email address');
      return;
    }

    // Age validation
    const age = parseInt(userData.age);
    if (isNaN(age) || age < 1 || age > 120) {
      Alert.alert('Validation Error', 'Please enter a valid age (1-120)');
      return;
    }

    setIsGenerating(true);

    try {
      // Create QR code data
      const qrData = JSON.stringify({
        name: userData.name.trim(),
        age: age,
        email: userData.email.trim(),
        timestamp: new Date().toISOString(),
      });

      // Generate QR code URL
      const qrUrl = `${QR_CONFIG.apiUrl}?size=${QR_CONFIG.size}&data=${encodeURIComponent(qrData)}`;
      
      setQrCodeUrl(qrUrl);
    } catch (error) {
      Alert.alert('Error', 'Failed to generate QR code. Please try again.');
      console.error('QR Generation Error:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const clearForm = () => {
    setUserData({
      name: '',
      age: '',
      email: '',
    });
    setQrCodeUrl('');
  };

  const updateUserData = (field: keyof UserData, value: string) => {
    setUserData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  return {
    userData,
    qrCodeUrl,
    isGenerating,
    generateQRCode,
    clearForm,
    updateUserData,
  };
};
