function Preview({ cv }) {

    return (
        <div className="app">
            {cv.map(section =>
                <div key={section.sectionID} className="section">
                    <h3>{section.sectionName}</h3>
                    {section.subSections.map(sub =>
                        <div key={sub.subSectionID} className="subSection">
                            <h4>{sub.subSectionName}</h4>
                            <ul className="contents" >
                                {sub.content.map(line =>
                                    <li key={line.key} >
                                        {line.name}: {line.value} </li>)}
                            </ul>
                            
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}

export default Preview