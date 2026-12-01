import "../Input.css";

interface Ops {
    id: number;
    cat: string;
    value: string;
}

interface SelectProps {
    id: string;
    name: string;
    value: string;
    opcoes: Ops[]
    onChange: (evt: React.ChangeEvent<HTMLSelectElement>) => void;
}

const Select = ({ value, name, id, onChange = () => { }, opcoes }: SelectProps) => {

    return (
        <select name={name} id={id} className={"select"} value={value} onChange={(evt) => {
            onChange(evt);
        }}>
            {opcoes?.map((cat) => {
                return (
                    <option key={cat.id} value={cat?.value} className={"opcao"} onClick={() => {
                    }}>{cat?.cat}</option>
                )
            })}
        </select>
    );
};

export default Select;