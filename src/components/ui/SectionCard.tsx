import React from 'react';

interface SectionCardProps {
  children: React.ReactNode;
  className?: string;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '4xl' | '5xl' | '6xl' | '7xl' | 'full';
}

const maxWidthMap = {
  sm: 'max-w-screen-sm',
  md: 'max-w-screen-md',
  lg: 'max-w-screen-lg',
  xl: 'max-w-screen-xl',
  '2xl': 'max-w-2xl',
  '4xl': 'max-w-4xl',
  '5xl': 'max-w-5xl',
  '6xl': 'max-w-6xl',
  '7xl': 'max-w-7xl',
  full: 'max-w-full',
};

export const SectionCard: React.FC<SectionCardProps> = ({
  children,
  className = '',
  maxWidth = '6xl',
}) => {
  return (
    <div className={`relative z-20 mx-auto px-4 sm:px-6 lg:px-8 -mt-16 sm:-mt-20 md:-mt-24 mb-16 sm:mb-24 ${maxWidthMap[maxWidth]}`}>
      <div
        className={`bg-white rounded-lg shadow-card border border-gray-100 p-6 sm:p-10 md:p-14 ${className}`}
      >
        {children}
      </div>
    </div>
  );
};
