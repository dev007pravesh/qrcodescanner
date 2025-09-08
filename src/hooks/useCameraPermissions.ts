import { useEffect } from 'react';
import { useCameraPermissions as useExpoCameraPermissions } from 'expo-camera';
import { Alert } from 'react-native';

export const useCameraPermissions = () => {
  const [permission, requestPermission] = useExpoCameraPermissions();

  useEffect(() => {
    if (permission && !permission.granted) {
      requestPermission();
    }
  }, [permission, requestPermission]);

  const handlePermissionRequest = async () => {
    try {
      const result = await requestPermission();
      if (!result.granted) {
        Alert.alert(
          'Permission Required',
          'Camera permission is required to scan QR codes. Please enable it in your device settings.',
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Settings', onPress: () => {} }, // Could open settings
          ]
        );
      }
      return result.granted;
    } catch (error) {
      console.error('Permission request error:', error);
      Alert.alert('Error', 'Failed to request camera permission');
      return false;
    }
  };

  return {
    permission,
    requestPermission: handlePermissionRequest,
    isGranted: permission?.granted ?? false,
    isLoading: !permission,
  };
};
