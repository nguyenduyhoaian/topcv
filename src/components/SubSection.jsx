import Content from "./Content"

export default function SubSection({ subSection }) {
    function handleClick(){

    }
    return (
        <div className="subSection">
            <h3>{subSection.subSectionID}</h3>
            <Content content={subSection.content} />
            <button border="none" onClick={handleClick}>+</button>
        </div>
    )
}