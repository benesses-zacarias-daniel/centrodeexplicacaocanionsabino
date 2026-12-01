import "../Input.css";

interface TextareaProps {
    id: string;
    className: string;
    placeholder: string;
    value: string;
    onChange: (evt: React.ChangeEvent<HTMLTextAreaElement>) => void;
}

const Textarea = ({ id, className = "", placeholder = "", value, onChange = () => { } }: TextareaProps) => {
    return (
        <textarea id={id} className={className} placeholder={placeholder} required={true} value={value} onChange={(evt) => { onChange(evt) }} />
    );
};

export default Textarea;