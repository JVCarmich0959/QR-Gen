import React, { useState, useEffect } from 'react';
import { QrCode } from 'lucide-react';
import TypeSelector from '../TypeSelector';
import QRDisplay from '../QRDisplay';
import { useQRGenerator } from '../../hooks';
import { QR_TYPES } from '../../utils/constants';
import styles from './QRGenerator.module.css';

const QRGenerator = () => {
  const [text, setText] = useState('');
  const [selectedType, setSelectedType] = useState('text');
  const { qrCodeUrl, isLoading, generateQR } = useQRGenerator();

  const selectedTypeInfo = QR_TYPES.find(type => type.id === selectedType);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setText(value);
  };

  // Debounced QR generation
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      generateQR(text, selectedType);
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [text, selectedType, generateQR]);

  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        {/* Header */}
        <header className={styles.header}>
          <div className={styles.titleWrapper}>
            <QrCode size={32} />
            <h1 className={styles.title}>QR Generator</h1>
          </div>
          <p className={styles.subtitle}>Create QR codes instantly</p>
        </header>

        {/* Type Selector */}
        <TypeSelector
          selectedType={selectedType}
          onTypeChange={setSelectedType}
        />

        {/* Input */}
        <div className={styles.inputWrapper}>
          <textarea
            value={text}
            onChange={handleInputChange}
            placeholder={selectedTypeInfo?.placeholder || 'Enter text...'}
            className={styles.textarea}
          />
        </div>

        {/* QR Display */}
        {qrCodeUrl && (
          <QRDisplay 
            qrCodeUrl={qrCodeUrl}
            isLoading={isLoading}
            inputText={text}
          />
        )}

        {/* Helper Text */}
        <div className={styles.helperText}>
          {selectedType === 'wifi' && (
            <p>Format: NetworkName:Password:Security (e.g., MyWiFi:password123:WPA)</p>
          )}
          {selectedType === 'sms' && (
            <p>Enter phone number with country code (e.g., +1234567890)</p>
          )}
          {!text && (
            <p>Start typing to generate your QR code instantly</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default QRGenerator;