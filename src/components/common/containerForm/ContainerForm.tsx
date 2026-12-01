import type { ReactNode } from "react";

interface ContainerFormProps {
    children: ReactNode;
    className?: string;
    onSubmit?: (evt: React.FormEvent<HTMLFormElement>) => void
}

const ContainerForm = ({ children, className = "", onSubmit = () => { } }: ContainerFormProps) => {

    return (
        <form className={className} onSubmit={(evt) => { onSubmit(evt) }}>
            {children}
        </form>
    )
}

export default ContainerForm;