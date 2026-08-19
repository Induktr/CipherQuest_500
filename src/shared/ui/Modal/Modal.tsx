import clsx from 'clsx';
import { type FC } from 'react';

import type { ModalProps } from '../../types/standart';

import '../../../index.css';

export const Modal: FC<Partial<ModalProps>> = ({ className, children, type, isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose?.();
    }
  };
  
  return (
    <>
      <div className={clsx("modal", className, type === "default" ? 'modal-overlay' : 'modal-panel-mobile')} onClick={handleOverlayClick}>
        <div className={clsx(className, type === "default" ? 'modal-base-con' : 'modal-con')}>
          {children}
        </div>
      </div>
    </>
  )
}
