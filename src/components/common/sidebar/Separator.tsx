import React from 'react';

export interface SeparatorProps {
  /** Orientation of the separator */
  orientation?: 'horizontal' | 'vertical';
  /** Thickness of the separator line */
  thickness?: 'thin' | 'medium' | 'thick';
  /** Color variant */
  variant?: 'default' | 'subtle' | 'strong';
  /** Custom className for additional styling */
  className?: string;
  /** Whether to show the shadow effect */
  showShadow?: boolean;
  /** Custom color override */
  color?: string;
}

/**
 * A reusable separator component with subtle shadow effects
 * Perfect for dividing sections and creating visual hierarchy
 */
export const Separator = ({
  orientation = 'horizontal',
  thickness = 'thin',
  variant = 'default',
  className = '',
  showShadow = true,
  color,
}: SeparatorProps) => {
  const getThicknessClass = () => {
    switch (thickness) {
      case 'thin':
        return 'h-px';
      case 'medium':
        return 'h-0.5';
      case 'thick':
        return 'h-1';
      default:
        return 'h-px';
    }
  };

  const getVariantClass = () => {
    switch (variant) {
      case 'default':
        return 'bg-[#EDEEF1] dark:bg-[#0D0D0D]';
      case 'subtle':
        return 'bg-sidebar-text/20';
      case 'strong':
        return 'bg-sidebar-text/40';
      default:
        return 'bg-[#EDEEF1] dark:bg-[#0D0D0D]';
    }
  };

  const getShadowClass = () => {
    if (!showShadow) return '';
    return 'shadow-[0_1.11px_0_0_#F8F9F9] dark:shadow-[0_1.11px_2px_0_#F8F9F91F]';
  };

  const baseClasses = `
    ${getThicknessClass()}
    ${getVariantClass()}
    ${getShadowClass()}
    ${orientation === 'vertical' ? 'w-px h-full' : 'w-full'}
    ${orientation === 'vertical' ? 'h-auto' : ''}
  `.trim();

  const customStyle = color ? { backgroundColor: color } : {};

  return (
    <div
      className={`${baseClasses} ${className}`}
      style={customStyle}
      role="separator"
      aria-orientation={orientation}
    />
  );
};
