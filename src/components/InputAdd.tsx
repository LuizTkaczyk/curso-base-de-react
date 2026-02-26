import { useRef, useState } from "react";

interface IInputAddProps {
    onAdd(value:string): void;
}

export const InputAdd = (props: IInputAddProps) => {
    const inputRef = useRef<HTMLInputElement>(null);
    const [value, setValue] = useState('');

    const handleAdd = () => {
        props.onAdd(value); 
        setValue('');
        inputRef.current?.focus();
    }

    return (
        <div>
            <input value={value} onChange={e => setValue(e.target.value)} ref={inputRef}></input>

            <button onClick={handleAdd}>Adicionar</button>
        </div>
    )
}