import clsx from 'clsx';
import { type FC } from 'react';

import type { ModalNavProps } from '../../types/standart';

import '../../../index.css';

export const ModalNav: FC<Partial<ModalNavProps>> = ({ className, children, type, isOpen, onClose, id }) => {
  if (!isOpen && id) return null;

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      if(id) {
        onClose?.();
      }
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
