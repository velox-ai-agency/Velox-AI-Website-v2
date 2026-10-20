import React from 'react';
import { ThemeMode } from '../utils/theme';

export type LogoVariantType = 'dark-asset' | 'vector' | 'original-asset' | 'v1' | 'v2' | 'v3' | 'v4';

export interface VeloxLogoProps {
  className?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  showText?: boolean;
  animated?: boolean;
  variant?: LogoVariantType;
  theme?: ThemeMode;
}

export const logoVariationsData = [
  {
    id: 'v1' as const,
    name: 'Velocity Shards V1',
    description: 'Kinetic faceted V with forward speed streaks and cyan neural nodes',
    src: '/assets/logos/velox-v1.jpg',
  },
  {
    id: 'v2' as const,
    name: 'Kinetic Neural Arrow V2',
    description: 'Gold chevron frame with high-velocity electric cyan synapse arrow',
    src: '/assets/logos/velox-v2.jpg',
  },
  {
    id: 'v3' as const,
    name: 'Sculptural Ribbon V3',
    description: 'Matte titanium mobius loop with gold bevel and cyan AI core',
    src: '/assets/logos/velox-v3.jpg',
  },
  {
    id: 'v4' as const,
    name: 'Stealth Wing V4',
    description: 'Minimalist aerodynamic faceted V with neon cyan fiber optics and gold trim',
    src: '/assets/logos/velox-v4.jpg',
  },
  {
    id: 'dark-asset' as const,
    name: 'Dark Luxe Emblem',
    description: 'Original brand emblem reimagined for dark luxury interface',
    src: '/assets/velox-logo-dark.jpg',
  },
  {
    id: 'original-asset' as const,
    name: 'Original Brand Mark',
    description: 'Official Velox AI vector artwork on clean white backdrop',
    src: '/assets/aistudio/velox-logo_2__84d8ab5d.png',
  },
];

export const VeloxLogo: React.FC<VeloxLogoProps> = ({
  className = '',
  size = 'md',
  showText = false,
  animated = true,
  variant = 'original-asset',
  theme = 'cyan',
}) => {
  const sizeMap = {
    xs: 'w-6 h-6',
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
    xl: 'w-20 h-20',
    '2xl': 'w-28 h-28',
  };

  const textMap = {
    xs: 'text-base',
    sm: 'text-lg',
    md: 'text-xl sm:text-2xl',
    lg: 'text-2xl sm:text-3xl',
    xl: 'text-4xl',
    '2xl': 'text-5xl',
  };

  // Determine dynamic colors for SVG vector variant based on theme
  const getThemePalette = () => {
    switch (theme) {
      case 'gold':
        return {
          vGradientFrom: '#4A3B1E',
          vGradientTo: '#17140B',
          accentColor: '#D4AF37',
          accentSecondary: '#F59E0B',
          glowRgba: 'rgba(212, 175, 55, 0.4)',
        };
      case 'emerald':
        return {
          vGradientFrom: '#064E3B',
          vGradientTo: '#06281E',
          accentColor: '#10B981',
          accentSecondary: '#34D399',
          glowRgba: 'rgba(16, 185, 129, 0.4)',
        };
      case 'light':
        return {
          vGradientFrom: '#0B2545',
          vGradientTo: '#133E87',
          accentColor: '#0284C7',
          accentSecondary: '#00C2FF',
          glowRgba: 'rgba(2, 132, 199, 0.25)',
        };
      case 'cyan':
      default:
        return {
          vGradientFrom: '#133E87',
          vGradientTo: '#0B2545',
          accentColor: '#00D2FF',
          accentSecondary: '#38BDF8',
          glowRgba: 'rgba(0, 210, 255, 0.45)',
        };
    }
  };

  const palette = getThemePalette();

  // Check if image-based variant
  const isImageVariant = variant !== 'vector';
  const imageSrcMap: Record<string, string> = {
    'dark-asset': '/assets/velox-logo-dark.jpg',
    'original-asset': '/assets/aistudio/velox-logo_2__84d8ab5d.png',
    v1: '/assets/logos/velox-v1.jpg',
    v2: '/assets/logos/velox-v2.jpg',
    v3: '/assets/logos/velox-v3.jpg',
    v4: '/assets/logos/velox-v4.jpg',
  };

  const imgSrc = imageSrcMap[variant] || '/assets/aistudio/velox-logo_2__84d8ab5d.png';

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      {/* Logo Graphic Container */}
      <div className={`relative ${sizeMap[size]} shrink-0 flex items-center justify-center`}>
        {isImageVariant ? (
          <div className={`relative w-full h-full rounded-xl overflow-hidden transition-all duration-300 ${
            variant === 'original-asset'
              ? 'bg-white p-1 border border-cyan-400/50 shadow-[0_0_15px_rgba(0,210,255,0.3)] hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(0,210,255,0.5)]'
              : 'border border-[var(--theme-border)] shadow-[0_0_20px_rgba(0,210,255,0.2)]'
          }`}>
            <img
              src={imgSrc}
              alt="Velox AI Logo"
              className={`w-full h-full ${variant === 'original-asset' ? 'object-contain' : 'object-cover'}`}
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/assets/aistudio/velox-logo_2__84d8ab5d.png';
              }}
            />
            {variant !== 'original-asset' && (
              <div className="absolute inset-0 rounded-xl ring-1 ring-inset ring-white/10 pointer-events-none"></div>
            )}
          </div>
        ) : (
          /* Precision Vector SVG representation of the exact user logo geometry */
          <svg
            viewBox="0 0 500 500"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
            style={{ filter: `drop-shadow(0 0 12px ${palette.glowRgba})` }}
          >
            <defs>
              <linearGradient id={`vBodyGrad-${theme}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={palette.vGradientFrom} />
                <stop offset="100%" stopColor={palette.vGradientTo} />
              </linearGradient>
              <linearGradient id={`nodeGrad-${theme}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={palette.accentSecondary} />
                <stop offset="100%" stopColor={palette.accentColor} />
              </linearGradient>
            </defs>

            {/* Left speed accent stripe */}
            <polygon
              points="70,125 95,125 240,405 220,418"
              fill={palette.accentColor}
            />

            {/* Main Primary "V" Body */}
            <polygon
              points="105,125 180,125 255,385 365,190 355,160 375,160 435,225 375,285 375,245 255,425"
              fill={`url(#vBodyGrad-${theme})`}
            />

            {/* Neural Network Nodes & Links */}
            <g className={animated ? 'animate-pulse' : ''}>
              <line x1="315" y1="185" x2="280" y2="120" stroke={palette.accentColor} strokeWidth="8" strokeLinecap="round" />
              <line x1="315" y1="185" x2="355" y2="135" stroke={palette.accentColor} strokeWidth="8" strokeLinecap="round" />
              <line x1="315" y1="185" x2="245" y2="160" stroke={palette.accentColor} strokeWidth="8" strokeLinecap="round" />
              <line x1="315" y1="185" x2="255" y2="220" stroke={palette.accentColor} strokeWidth="8" strokeLinecap="round" />
              <line x1="315" y1="185" x2="345" y2="210" stroke={palette.accentColor} strokeWidth="8" strokeLinecap="round" />

              <circle cx="315" cy="185" r="24" fill={`url(#nodeGrad-${theme})`} />
              <circle cx="280" cy="120" r="18" fill={`url(#nodeGrad-${theme})`} />
              <circle cx="355" cy="135" r="14" fill={`url(#nodeGrad-${theme})`} />
              <circle cx="245" cy="160" r="18" fill={`url(#nodeGrad-${theme})`} />
              <circle cx="255" cy="220" r="16" fill={`url(#nodeGrad-${theme})`} />
              <circle cx="345" cy="210" r="14" fill={`url(#nodeGrad-${theme})`} />
            </g>

            {/* Dynamic Arrow Accent on Right Stem */}
            <path
              d="M375,160 L440,225 L375,290 L375,250 L320,195 L375,160 Z"
              fill={palette.accentColor}
              opacity="0.95"
            />
          </svg>
        )}
      </div>

      {/* Brand Text */}
      {showText && (
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span className={`${textMap[size]} font-black tracking-tight text-[var(--theme-text-title)]`}>
              VELOX <span style={{ color: palette.accentColor }}>AI</span>
            </span>
            <span 
              className="px-1.5 py-0.5 text-[9px] uppercase font-mono font-bold tracking-wider rounded"
              style={{
                backgroundColor: `${palette.accentColor}20`,
                color: palette.accentColor,
                border: `1px solid ${palette.accentColor}40`,
              }}
            >
              EGYPT &amp; GCC
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
