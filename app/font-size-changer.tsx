import React, { useState, useEffect } from 'react';

const FontSizeChanger = () => {
  const [activeSize, setActiveSize] = useState('normal');

  const changeFontSize = (size) => {
    const allElements = document.querySelectorAll('*');

    allElements.forEach((el) => {
      if (size === 'normal') {
        (el as HTMLElement).style.removeProperty('font-size');
      } else {
        const fontSize = size === 'small' ? '12px' : '20px';
        (el as HTMLElement).style.setProperty('font-size', fontSize, 'important');
      }
    });
    
    setActiveSize(size);
  };

  useEffect(() => {
    // Initialize with normal size
    setActiveSize('normal');
  }, []);

  return (
    <div className="font-size-controls">
      <button 
        onClick={() => changeFontSize('small')}
        className={activeSize === 'small' ? 'active' : ''}
        aria-label="Decrease text size"
      >
        A-
      </button>
      <button 
        onClick={() => changeFontSize('normal')}
        className={activeSize === 'normal' ? 'active' : ''}
        aria-label="Normal text size"
      >
        A
      </button>
      <button 
        onClick={() => changeFontSize('large')}
        className={activeSize === 'large' ? 'active' : ''}
        aria-label="Increase text size"
      >
        A+
      </button>
    </div>
  );
};

export default FontSizeChanger;
