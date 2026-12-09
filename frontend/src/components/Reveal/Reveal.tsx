import type { CSSProperties, ReactNode } from 'react';
import useReveal from '../../hooks/useReveal';

type RevealVariant =
  'up' | 'left' | 'right' | 'tilt' | 'zoom' | 'wipe' | 'heading';

type RevealProps = {
  children: ReactNode;
  variant?: RevealVariant;
  index?: number;
  className?: string;
};

function Reveal({
  children,
  variant = 'up',
  index = 0,
  className = '',
}: RevealProps) {
  const ref = useReveal();

  const classes = [
    'reveal',
    variant === 'up' ? '' : `reveal--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const style = { '--reveal-index': index } as CSSProperties;

  return (
    <div ref={ref} className={classes} style={style}>
      {children}
    </div>
  );
}

export default Reveal;
