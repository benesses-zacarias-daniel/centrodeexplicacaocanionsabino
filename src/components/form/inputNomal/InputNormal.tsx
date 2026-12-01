import "../Input.css";

interface InputNormalProps {
    type: "text" | "phone";
    id: string;
    placeholder: string;
    value: string;
    className: string;
    onChange: (evt: React.ChangeEvent<HTMLInputElement>) => void;
    onInvalid: (evt: React.FormEvent<HTMLInputElement>) => void;
    onInput: (evt: React.FormEvent<HTMLInputElement>) => void;
    minLength?: number
}

const InputNormal = ({ type, id, placeholder, value, className = "", onChange = () => { }, onInvalid = () => { }, onInput = () => { }, minLength }: InputNormalProps) => {

    return (
        <input type={type} className={className} id={id} placeholder={placeholder} minLength={minLength} onInvalid={(evt) => { onInvalid(evt) }} onInput={(evt) => { onInput(evt) }} required={true} value={value} onChange={(evt) => { onChange(evt) }} />
    );
}

export default InputNormal;