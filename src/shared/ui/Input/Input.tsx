import type { InputProps } from '../../types/standart';
import './App.css';

function Input({
  className,
  type,
  placeholder
}: InputProps) {
  return (
    <>
      <input className={className} type={type} placeholder={placeholder} />
    </>
  )
}

export default Input
