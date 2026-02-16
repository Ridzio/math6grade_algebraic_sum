
import React from 'react';

interface MathBlockProps {
  children: React.ReactNode;
  center?: boolean;
}

export const MathBlock: React.FC<MathBlockProps> = ({ children, center = false }) => {
  return (
    <div className={`my-2 p-2 bg-slate-100 border-l-4 border-blue-500 rounded font-mono text-lg text-slate-900 ${center ? 'text-center' : ''}`}>
      {children}
    </div>
  );
};
