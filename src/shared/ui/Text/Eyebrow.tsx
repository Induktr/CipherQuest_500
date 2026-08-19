import type { EyebrowProps } from '../../types/standart';
import '../../../index.css';

function Eyebrow({ className, children }: EyebrowProps) {
  return (
    <span className={className}>{children}</span>
  )
}

export default Eyebrow
