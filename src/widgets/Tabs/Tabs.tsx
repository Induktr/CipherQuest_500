import { type FC } from "react";
import type { TabsProps } from "../../shared/types/standart";

export const Tabs: FC<TabsProps> = ({ children, className, ...props }) => {
    return (   
        <div
            className={className}
            {...props}
        >
            {children}
        </div>
    )
};
