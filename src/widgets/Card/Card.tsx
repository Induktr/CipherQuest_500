import type { CardProps } from '../../shared/types/standart';
import '../../index.css';
import type { FC } from 'react';

export const Card: FC<CardProps> = ({ className, children }) => {
  return (
    <div className={className}>
      {children}
    </div>
  )
}
