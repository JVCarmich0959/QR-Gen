import { useState, useCallback } from 'react';
import { generateQRCode } from '../utils/qrService';
import { formatInput } from '../utils/formatters';

export const useQRGenerator = () => {
  const [qrCodeUrl, setQrCodeUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const generateQR = useCallback(async (text, type) => {
    if (!text.trim()) {
      setQrCodeUrl('');
      return;
    }

    setIsLoading(true);
    try {
      const formattedText = formatInput(text, type);
      const url = await generateQRCode(formattedText);
      setQrCodeUrl(url);
    } catch (error) {
      console.error('Error generating QR code:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { qrCodeUrl, isLoading, generateQR };
};