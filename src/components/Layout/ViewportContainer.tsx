import React from 'react';
import '../../styles/index.css';

interface ViewportContainerProps {
  children: React.ReactNode;
}

export const ViewportContainer: React.FC<ViewportContainerProps> = ({ children }) => {
  return (
    <div className="viewport-container">
      <div className="mobile-viewport">
        {children}
      </div>
    </div>
  );
};
