import Detail from "./Detail";

function Content({ content }) {

    return (
        <ul>
            {content.map(c => <li key={c.key}>{c.name}: {Array.isArray(c.value)? <Detail detail={c.value}/> :  c.value}</li>)}
        </ul>
    )}

export default Content