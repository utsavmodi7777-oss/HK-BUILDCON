import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-16 h-16',
    lg: 'w-24 h-24',
    xl: 'w-32 h-32'
  };

  return (
    <div className={`${sizeClasses[size]} ${className}`}>
      <svg
        viewBox="0 0 200 200"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Background Circle */}
        <defs>
          <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#374151" />
            <stop offset="100%" stopColor="#1f2937" />
          </linearGradient>
          <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="2" dy="4" stdDeviation="3" floodColor="#000000" floodOpacity="0.3"/>
          </filter>
        </defs>
        
        <circle
          cx="100"
          cy="100"
          r="95"
          fill="url(#bgGradient)"
          filter="url(#shadow)"
        />
        
        {/* HK Letters */}
        <g fill="white" fontSize="48" fontFamily="Arial, sans-serif" fontWeight="bold">
          {/* H Letter */}
          <rect x="35" y="60" width="8" height="50" />
          <rect x="35" y="82" width="25" height="6" />
          <rect x="52" y="60" width="8" height="50" />
          
          {/* K Letter */}
          <rect x="75" y="60" width="8" height="50" />
          <polygon points="83,82 95,60 105,60 90,85 107,110 97,110 83,90" />
        </g>
        
        {/* Company Name */}
        <text
          x="100"
          y="135"
          textAnchor="middle"
          fill="white"
          fontSize="14"
          fontFamily="Arial, sans-serif"
          fontWeight="600"
          letterSpacing="2px"
        >
          H&K BUILDCON
        </text>
        
        {/* Tagline */}
        <text
          x="100"
          y="155"
          textAnchor="middle"
          fill="#f97316"
          fontSize="10"
          fontFamily="Arial, sans-serif"
          fontWeight="400"
          letterSpacing="1px"
        >
          IMAGINE IT. DELIVERED
        </text>
        
        {/* Decorative Elements */}
        <circle cx="100" cy="170" r="2" fill="#f97316" />
        <circle cx="90" cy="170" r="1" fill="#f97316" opacity="0.6" />
        <circle cx="110" cy="170" r="1" fill="#f97316" opacity="0.6" />
      </svg>
    </div>
  );
};