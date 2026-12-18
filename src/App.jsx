import { useState } from 'react'
import EditorPanel from './components/EditorPanel.jsx'
import PreviewPhone from './components/PreviewPhone.jsx'
import defaultCampaign, { makeQuestion } from './data/defaultCampaign.js'
import './App.css'

// App holds the ONE campaign object. Every helper below makes a NEW
// object with ... spread — never changes the old one directly.

function App() {
  const [activeTab, setActiveTab] = useState('content')
  const [campaign, setCampaign] = useState(defaultCampaign)

  const updateQuestion = (id, changes) => {
    setCampaign((prev) => ({
      ...prev,
      questions: prev.questions.map((q) => (q.id === id ? { ...q, ...changes } : q)),
    }))
  }

  // Step 4: number of pages. Add blank questions or remove from the end.
  const setNumberOfPages = (n) => {
    const count = Math.max(1, Math.min(10, Number(n) || 1))
    setCampaign((prev) => {
      if (count === prev.questions.length) return prev
      if (count > prev.questions.length) {
        const extra = []
        for (let id = prev.questions.length + 1; id <= count; id++) extra.push(makeQuestion(id))
        return { ...prev, questions: [...prev.questions, ...extra] }
      }
      return { ...prev, questions: prev.questions.slice(0, count) }
    })
  }

  const addOption = (id) => {
    setCampaign((prev) => ({
      ...prev,
      questions: prev.questions.map((q) =>
        q.id === id ? { ...q, options: [...q.options, `Option ${q.options.length + 1}`] } : q
      ),
    }))
  }

  const updateOption = (id, index, value) => {
    setCampaign((prev) => ({
      ...prev,
      questions: prev.questions.map((q) =>
        q.id === id ? { ...q, options: q.options.map((o, i) => (i === index ? value : o)) } : q
      ),
    }))
  }

  const deleteOption = (id, index) => {
    setCampaign((prev) => ({
      ...prev,
      questions: prev.questions.map((q) => {
        if (q.id !== id || q.options.length <= 2) return q // keep at least 2
        return { ...q, options: q.options.filter((_, i) => i !== index) }
      }),
    }))
  }

  // Generic nested update for styling / thankYou.
  // path is like 'questionTitle.color' or 'backdrop.opacity'.
  const setByPath = (obj, path, value) => {
    const keys = path.split('.')
    const next = { ...obj }
    let cur = next
    for (let i = 0; i < keys.length - 1; i++) {
      cur[keys[i]] = { ...cur[keys[i]] }
      cur = cur[keys[i]]
    }
    cur[keys[keys.length - 1]] = value
    return next
  }

  const updateStyling = (path, value) => {
    setCampaign((prev) => ({ ...prev, styling: setByPath(prev.styling, path, value) }))
  }

  const updateThankYou = (changes) => {
    setCampaign((prev) => ({ ...prev, thankYou: { ...prev.thankYou, ...changes } }))
  }

  const updateThankYouStyling = (path, value) => {
    setCampaign((prev) => ({ ...prev, styling: setByPath(prev.styling, path, value) }))
  }

  return (
    <div className="app">
      <header>
        <h1>Survey Builder</h1>
        <p>Content and Styling on the left, live mobile preview on the right.</p>
      </header>

      <main className="layout">
        <section className="editor">
          <EditorPanel
            activeTab={activeTab}
            onTabChange={setActiveTab}
            campaign={campaign}
            setNumberOfPages={setNumberOfPages}
            updateQuestion={updateQuestion}
            addOption={addOption}
            updateOption={updateOption}
            deleteOption={deleteOption}
            updateStyling={updateStyling}
            updateThankYou={updateThankYou}
            updateThankYouStyling={updateThankYouStyling}
          />
        </section>

        <section className="preview">
          <PreviewPhone campaign={campaign} />
        </section>
      </main>
    </div>
  )
}

export default App
