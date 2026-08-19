import type { FC } from "react";

import type { FooterProps } from "../../shared/types/standart"

import '../../index.css';

export const Footer: FC<FooterProps> = ({ className, children }) => {
  return (
    <footer className={className}>{children}</footer>
  )
}
