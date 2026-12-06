import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import CVEditor from './components/CVEditor.jsx'

import sampleData from './data/sampleData.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CVEditor  initCV={sampleData}/>
  </StrictMode>,
)
