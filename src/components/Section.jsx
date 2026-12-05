import SubSection from "./SubSection"
import { useState } from 'react'
function Section({ section,handleRemove }) {

    const [subList, setSubList] = useState(section.subSections)


    function handleClick() {
        setSubList(subList => [
            ...subList,
            { subSectionID: crypto.randomUUID(), content: [] }
        ])
    }

    return (
        <div className="section">
            <button onClick={handleRemove} >Remove this section</button>
            <h2> {section.sectionName}    </h2>
            {subList.map(sub => <SubSection key={sub.subSectionID} subSection={sub} />)}
            <button onClick={handleClick}>Add {section.sectionName}</button>
        </div>
    )
}
export default Section