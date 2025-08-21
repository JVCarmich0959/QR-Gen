import React from 'react';
import { Download, Copy, Check } from 'lucide-react';
import { useClipboard } from '../../hooks';
import { downloadFile } from '../../utils/formatters';
import styles from './QRDisplay.module.css';

const QRDisplay = ({ qrCodeUrl, isLoading, inputText }) => {
  const { copyToClipboard, copied } = useClipboard();

  const handleDownload = () => {
    downloadFile(qrCodeUrl, `qr-code-${Date.now()}.png`);
  };

  const handleCopy = () => {
    copyToClipboard(inputText);
  };

  if (isLoading) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>Generating QR code...</div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.qrWrapper}>
        <img 
          src={qrCodeUrl} 
          alt="Generated QR Code" 
          className={styles.qrImage} 
        />
      </div>
      
      <div className={styles.actions}>
        <button onClick={handleDownload} className={styles.downloadBtn}>
          <Download size={16} />
          Download QR Code
        </button>
        
        <button onClick={handleCopy} className={`${styles.copyBtn} ${copied ? styles.copied : ''}`}>
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? 'Copied!' : 'Copy Text'}
        </button>
      </div>
    </div>
  );
};

export default QRDisplay;