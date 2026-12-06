import Content from "./Content"

export default function SubSection({ sectionID, subSection, actions }) {
    return (
        <div className="subSection">
            <input
                value={subSection.subSectionName}
                onChange={e => actions.updateSubSectionName(sectionID, subSection.subSectionID, e.target.value)}
            />
            <button onClick={() => actions.removeSubSection(sectionID, subSection.subSectionID)}>-</button>
            <Content
                content={subSection.content}
                sectionID={sectionID}
                subSectionID={subSection.subSectionID}
                actions={actions}
            />
            <button onClick={() => actions.addField(sectionID, subSection.subSectionID)}>Add more field</button>
        </div>
    )
}