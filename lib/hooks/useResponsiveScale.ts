import { useState, useEffect } from 'react';

export const useResponsiveScale = () => {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const calculateScale = () => {
      const baseWidth = 1920;
      const baseHeight = 1080;
      const currentWidth = window.innerWidth;
      const currentHeight = window.innerHeight;
      
      const widthScale = currentWidth / baseWidth;
      const heightScale = currentHeight / baseHeight;
      const newScale = Math.min(widthScale, heightScale, 1.5);
      
      setScale(Math.max(newScale, 0.6));
    };

    calculateScale();
    window.addEventListener('resize', calculateScale);
    return () => window.removeEventListener('resize', calculateScale);
  }, []);

  return scale;
};