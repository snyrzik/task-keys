import { useState } from 'react';
import { IItem } from './index';

function EditableName(props: { name: string }) {
    const [name, setName] = useState(props.name);
    const [draft, setDraft] = useState(props.name);
    const [editing, setEditing] = useState(false);

    function startEditing() {
        setDraft(name);
        setEditing(true);
    }

    if (!editing) {
        return <div onClick={startEditing}>{name}</div>;
    }

    return (
        <input
            autoFocus
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
                if (event.key === 'Enter') {
                    setName(draft);
                    setEditing(false);
                }
                if (event.key === 'Escape') {
                    setEditing(false);
                }
            }}
        />
    );
}

export function Keys(props: { initialData: IItem[]; sorting: 'ASC' | 'DESC' }) {
    const items = [...props.initialData];
    items.sort((a, b) => (props.sorting === 'ASC' ? a.id - b.id : b.id - a.id));

    return (
        <div>
            {items.map((item) => (
                <EditableName key={item.id} name={item.name} />
            ))}
        </div>
    );
}
