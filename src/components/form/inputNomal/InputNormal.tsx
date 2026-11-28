import "../Input.css";

interface InputNormalProps {
    type: "text" | "submit" | "reset";
    id: string;
    placeholder: string;
    value: string;
    className: string;
    onChange: () => void;
    onInvalid: () => void; onInput: () => void;
    minLength?: number
}

const InputNormal = ({ type, id, placeholder, value, className = "", onChange = () => { }, onInvalid = () => { }, onInput = () => { }, minLength }: InputNormalProps) => {

    return (
        <input type={type} className={className} id={id} placeholder={placeholder} minLength={minLength} onInvalid={() => { onInvalid() }} onInput={() => { onInput() }} required={true} value={value} onChange={() => { onChange() }} />
    );
}

export default InputNormal;