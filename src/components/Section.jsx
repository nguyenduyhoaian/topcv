import SubSection from "./SubSection"

function Section({ section, actions }) {
    return (
        <div className="section">
            <button onClick={() => actions.removeSection(section.sectionID)}>Remove this section</button>
            <input
                key={section.sectionID}
                value={section.sectionName}
                onChange={e => actions.updateSectionName(section.sectionID, e.target.value)}
            />
            {section.subSections.map(subSection => (
                <SubSection
                    key={subSection.subSectionID}
                    sectionID={section.sectionID}
                    subSection={subSection}
                    actions={actions}
                />
            ))}
            <button onClick={() => actions.addSubSection(section.sectionID)}>Add {section.sectionName}</button>
        </div>
    )
}

export default Section