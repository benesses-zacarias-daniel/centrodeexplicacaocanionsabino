import "../Input.css";

interface TextareaProps {
    id: string;
    className: string;
    placeholder: string;
    value: string;
    onChange: () => void;
}

const Textarea = ({ id, className = "", placeholder = "", value, onChange = () => { } }: TextareaProps) => {
    return (
        <textarea id={id} className={className} placeholder={placeholder} required={true} value={value} onChange={() => { onChange() }} />
    );
};

export default Textarea;