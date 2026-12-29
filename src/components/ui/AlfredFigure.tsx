import jenkinsButlerNoBg from '../../assets/jenkins-butler-nobg.svg';

interface AlfredFigureProps {
  className?: string;
  /** 'idle' | 'pouring' kept for compatibility with interactive states */
  pose?: 'idle' | 'pouring';
  /** Horizontally mirror the butler when needed */
  flipX?: boolean;
}

/**
 * Official Jenkins butler vector logo with its red circle background removed.
 * Used as Alfred across the floating cursor follower, section-docked butler,
 * mobile trigger, and chat drawer header.
 */
export function AlfredFigure({
  className = 'h-16 w-auto',
  flipX = false,
}: AlfredFigureProps) {
  return (
    <img
      src={jenkinsButlerNoBg}
      alt="Alfred — Jenkins butler"
      draggable={false}
      className={`select-none object-contain ${flipX ? '-scale-x-100' : ''} ${className}`}
    />
  );
}
