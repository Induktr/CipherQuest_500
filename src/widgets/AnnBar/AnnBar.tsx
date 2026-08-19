import type { FC } from 'react';
import type { AnnBarProps } from '../../shared/types/standart';
import '../../index.css';

export const AnnBar: FC<AnnBarProps> = ({ className, children, ...props }) => {
  return (
    <div className={className} {...props}>
      {children}
    </div>
  )
}
