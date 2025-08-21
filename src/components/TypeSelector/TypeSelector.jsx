import React from 'react';
import { QR_TYPES } from '../../utils/constants';
import styles from './TypeSelector.module.css';

const TypeSelector = ({ selectedType, onTypeChange }) => {
  return (
    <div className={styles.container}>
      <div className={styles.grid}>
        {QR_TYPES.map((type) => {
          const IconComponent = type.icon;
          const isSelected = selectedType === type.id;
          
          return (
            <button
              key={type.id}
              onClick={() => onTypeChange(type.id)}
              className={`${styles.button} ${isSelected ? styles.selected : ''}`}
            >
              <IconComponent size={18} />
              <span>{type.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default TypeSelector;