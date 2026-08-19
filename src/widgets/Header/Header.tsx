import type { HeaderProps } from "../../shared/types/standart"
import '../../index.css';

export const Header = ({ className, children }: HeaderProps) => {
  return (
    <header className={className}>{children}</header>
  )
}
