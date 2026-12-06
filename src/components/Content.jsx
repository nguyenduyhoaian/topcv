function Content({ content, sectionID, subSectionID, actions }) {
    return (
        <ul className="contents">
            {content.map(field => (
                <li key={field.key}>
                    <input
                        className="fieldName"
                        value={field.name}
                        onChange={e => actions.updateField(sectionID, subSectionID, field.key, 'name', e.target.value)}
                    />
                    <input
                        className="fieldValue"
                        value={field.value}
                        onChange={e => actions.updateField(sectionID, subSectionID, field.key, 'value', e.target.value)}
                    />
                    <button
                        className="btnRemove"
                        onClick={() => actions.removeField(sectionID, subSectionID, field.key)}
                    >
                        remove
                    </button>
                </li>
            ))}
        </ul>
    )
}

export default Content