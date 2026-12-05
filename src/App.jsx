import Section from './components/Section.jsx'
import sampleData from './data/sampleData.js'
import './style/App.css'
import { useState } from 'react'

function App({ cv }) {
  cv=sampleData

  const [sectionList, setSectionList] = useState(cv)


  function handleClick() {
    setSectionList(sectionList => [
      ...sectionList,
      { sectionID: crypto.randomUUID(), sectionName: "New Section", subSections: [] }
    ])
  }

function handleRemove(id){
setSectionList(sectionList=>sectionList.filter(s=>s.sectionID != id))
}

  return (
    <>
      {sectionList.map(section => <Section key={section.sectionID} section={section} handleRemove={()=>handleRemove(section.sectionID)} />)}
      <button onClick={handleClick}>Add new section</button>
    </>
  )
}

export default App