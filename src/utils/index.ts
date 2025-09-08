import { DataType } from '../types';

export const isUrl = (text: string): boolean => {
  return text.startsWith('http://') || text.startsWith('https://');
};

export const isImageUrl = (url: string): boolean => {
  const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.webp', '.svg'];
  const lowerUrl = url.toLowerCase();
  return imageExtensions.some(ext => lowerUrl.includes(ext)) || 
         lowerUrl.includes('image') || 
         lowerUrl.includes('photo') ||
         lowerUrl.includes('picture');
};

export const getDataType = (data: string): DataType => {
  if (isUrl(data)) {
    return isImageUrl(data) ? 'image' : 'url';
  }
  if (data.includes('@')) {
    return 'email';
  }
  if (/^\d+$/.test(data)) {
    return 'number';
  }
  return 'text';
};

export const formatTimestamp = (date: Date): string => {
  return date.toLocaleString();
};

export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};
