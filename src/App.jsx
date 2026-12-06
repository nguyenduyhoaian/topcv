import Section from './components/Section.jsx'
import './style/App.css'

function App({ cv, actions }) {
  return (
    <div className='app'>
      {cv.map(section => <Section key={section.sectionID} section={section} actions={actions} />)}
      <button onClick={actions.addSection}>Add new section</button>
    </div>
  )
}

export default App