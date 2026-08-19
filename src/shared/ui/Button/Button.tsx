import type { FC } from 'react';
import type { ButtonProps } from '../../types/standart';
import '../../../index.css';

export const Button: FC<Partial<ButtonProps>> = ({
  className,
  children,
  ...props
}) => {
  return (
    <button
      className={className}
      {...props}
      >
        {children}
    </button>
  )
}

export default Button
