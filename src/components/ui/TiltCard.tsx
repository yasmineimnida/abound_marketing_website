import type { ReactNode } from 'react';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  lift?: number;
  glare?: 'light' | 'dark' | 'none';
  as?: 'div' | 'article' | 'li';
}

/**
 * Clean, steady card wrapper (no distracting mouse-tracking tilt or glare).
 */
export default function TiltCard({
  children,
  className = '',
  as = 'div',
}: TiltCardProps) {
  const Tag = as;

  return <Tag className={`relative transition-colors duration-200 ${className}`}>{children}</Tag>;
}
