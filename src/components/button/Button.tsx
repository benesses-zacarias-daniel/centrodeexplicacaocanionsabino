import type { ReactNode } from "react";
import style from "./Button.module.css";

interface ButtonProps {
    children: ReactNode;
    onClick?: () => void;
    className?: string;
    type?: "button" | "submit" | "reset"
}


const Button = ({ children, onClick = () => { }, className = "", type = "button" }: ButtonProps) => {
    return (
        <button onClick={() => { onClick() }} type={type} className={`${style.estilo_padrao} ${className}`}>
            {children}
        </button>
    )
}

export default Button;