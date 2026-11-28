import type { ReactNode } from "react";

interface ContainerDivProps {
    children: ReactNode;
    className?: string;
    onClick?: (evt: React.MouseEvent<HTMLDivElement>) => void;
    id?: string
}

const ContainerDiv = ({ children, className = "", onClick, id }: ContainerDivProps) => {

    return (
        <div className={className} id={id} onClick={(evt) => {
            onClick?.(evt);
        }}>
            {children}
        </div>
    )
}

export default ContainerDiv;