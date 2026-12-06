import { useState } from "react"
import App from "../App.jsx"
import Preview from "./Preview.jsx"

function updateSection(cv, sectionID, update) {
  return cv.map(section => section.sectionID === sectionID ? update(section) : section)
}

function updateSubSection(cv, sectionID, subSectionID, update) {
  return updateSection(cv, sectionID, section => ({
    ...section,
    subSections: section.subSections.map(subSection =>
      subSection.subSectionID === subSectionID ? update(subSection) : subSection
    )
  }))
}

function CVEditor({ initCV }) {
  const [cv, setCV] = useState(initCV)

  const actions = {
    addSection() {
      const sectionID = crypto.randomUUID()
      setCV(current => [
        ...current,
        { sectionID, sectionName: "New Section", subSections: [] }
      ])
    },
    removeSection(sectionID) {
      setCV(current => current.filter(section => section.sectionID !== sectionID))
    },
    updateSectionName(sectionID, sectionName) {
      setCV(current => updateSection(current, sectionID, section => ({ ...section, sectionName })))
    },
    addSubSection(sectionID) {
      const subSectionID = crypto.randomUUID()
      setCV(current => updateSection(current, sectionID, section => ({
        ...section,
        subSections: [
          ...section.subSections,
          { subSectionID, subSectionName: "new Subsection", content: [] }
        ]
      })))
    },
    removeSubSection(sectionID, subSectionID) {
      setCV(current => updateSection(current, sectionID, section => ({
        ...section,
        subSections: section.subSections.filter(subSection => subSection.subSectionID !== subSectionID)
      })))
    },
    updateSubSectionName(sectionID, subSectionID, subSectionName) {
      setCV(current => updateSubSection(current, sectionID, subSectionID, subSection => ({
        ...subSection,
        subSectionName
      })))
    },
    addField(sectionID, subSectionID) {
      const key = crypto.randomUUID()
      setCV(current => updateSubSection(current, sectionID, subSectionID, subSection => ({
        ...subSection,
        content: [
          ...subSection.content,
          { key, name: "New item", value: "New value" }
        ]
      })))
    },
    removeField(sectionID, subSectionID, fieldKey) {
      setCV(current => updateSubSection(current, sectionID, subSectionID, subSection => ({
        ...subSection,
        content: subSection.content.filter(field => field.key !== fieldKey)
      })))
    },
    updateField(sectionID, subSectionID, fieldKey, property, value) {
      setCV(current => updateSubSection(current, sectionID, subSectionID, subSection => ({
        ...subSection,
        content: subSection.content.map(field =>
          field.key === fieldKey ? { ...field, [property]: value } : field
        )
      })))
    }
  }

  return (
    <>
      <App cv={cv} actions={actions} />
      <Preview cv={cv} />
    </>
  )
}

export default CVEditor