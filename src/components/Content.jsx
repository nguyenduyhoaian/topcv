import { useState } from 'react'

function Content({ content , handleRemoveClick }) {

    function Line({ line }) {
        const [name, setName] = useState(line.name)
        const [v, setValue] = useState(line.value)

        function onNameChange(value) { setName(value) }

        function onValueChange(value) { setValue(value) }

        return (
            <li key={line.key + 'li'}>
                <input key={line.key + 'name'} className="fieldName" onChange={e => onNameChange(e.target.value)} value={name} />
                <input key={line.key + 'value'} className="fieldValue" onChange={e => onValueChange(e.target.value)} value={v} />
                <button key={line.key + 'button'} className="btnRemove" onClick={()=>handleRemoveClick(line.key)}>remove</button>
            </li>
        )
    }

    return (
        <ul className="contents">
            {content.map(c => <Line key={c.key + 'feare'} line={c} />)}
        </ul>
    )
}

export default Content