import type { FC } from 'react';
import type { ButtonProps } from '../../types/standart';
import '../../../index.css';

export const Button: FC<Partial<ButtonProps>> = ({
  className,
  children,
  type,
  ...props
}) => {
  return (
    <button
      className={className}
      type={type}
      {...props}
      >
        {children}
    </button>
  )
}

export default Button
