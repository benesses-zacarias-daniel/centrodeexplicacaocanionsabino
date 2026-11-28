import type { ReactNode } from "react";

interface ContainerFormProps {
    children: ReactNode;
    className?: string;
    onSubmit?: () => void
}

const ContainerForm = ({ children, className = "", onSubmit = () => { } }: ContainerFormProps) => {

    return (
        <form className={className} onSubmit={() => { onSubmit() }}>
            {children}
        </form>
    )
}

export default ContainerForm;