import { useState } from "react";
import { Link } from "react-router";

interface ItodoItemProps {
    id: string;
    label: string;
    complete: boolean;
    onRemove(): void;
    onComplete(): void;
}
export const TodoItem = ({ id, label, complete, onComplete, onRemove }: ItodoItemProps) => {

    const [list, setList] = useState([
        { id: '1', label: 'Fazer café', complete: false },
        { id: '2', label: 'Fazer janta', complete: false },
        { id: '3', label: 'Fazer almoço', complete: false },
        { id: '4', label: 'Fazer almoço', complete: false },
    ]);

    // const handleConcluir = () => {
    //     setList([...list.map(item => ({ ...item, complete: item.id == listItem.id ? true : item.complete }))])
    // }

    // const handleRemover = () => {
    //     setList([...list.filter(item => item.id != id)])
    // }

    return (
        <li key={id}>
            <Link to={`/detalhe/${id}` }>
            {label}
            </Link>

            {complete ? 'Concluído' : ''}

            <button onClick={onComplete} >Concluir</button>

            <button onClick={onRemove}>Remover</button>
        </li>
    )
}