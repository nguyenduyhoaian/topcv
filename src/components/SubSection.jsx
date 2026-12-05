import Content from "./Content"
import { useState } from 'react'

export default function SubSection({ subSection }) {

    const [contentList, setContentList] = useState(subSection.content)

    function handleClick() {
        setContentList(contentList => [...contentList, { key: crypto.randomUUID(), name: "New item", value: "New value" }])
    }

    function handleRemoveClick(key) {
        setContentList(contentList => contentList.filter(c => c.key != key))
    }

    return (
        <div className="subSection">
            <h3>{subSection.subSectionID}</h3>
            <Content content={contentList} handleRemoveClick={handleRemoveClick} />
            <button border="none" onClick={handleClick}>Add more content</button>
        </div>
    )
}