import type { BadgeProps } from '../../types/standart';
import './App.css';

function Badge({ className, children }: BadgeProps) {
  return (
    <div className={className}>
      {children}
    </div>
  )
}

export default Badge
