import "../Input.css";

interface Diiscip {
    id: number;
    label: string;
    value: string;

}

interface InputCheckProps {
    discip: Diiscip[]
    onChange: (id: number, evt: React.ChangeEvent<HTMLInputElement>) => void;
    onInvalid: (evt: React.FormEvent<HTMLInputElement>) => void;
}

const InputCheck = ({ discip, onChange = () => { }, onInvalid = () => { } }: InputCheckProps) => {

    return (
        discip.map((disc) => {
            return (
                <div key={disc.id} className={"areaInputsDiscip"}>
                    <input type={"checkbox"} className={"inputDiscip"} id={`${disc.value}_${disc.id}`} value={disc.value} onChange={(evt) => { onChange(disc.id, evt) }} onInvalid={(evt) => { onInvalid(evt) }} />
                    <label htmlFor={`${disc.value}_${disc.id}`}>
                        {disc.label}
                    </label>
                </div>
            )
        })
    )
}

export default InputCheck;