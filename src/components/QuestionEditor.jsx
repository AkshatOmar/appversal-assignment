import { TextField, Toggle, SelectField } from './fields.jsx'

// One question's editor. Props come from ContentPage.
function QuestionEditor({ q, questions, updateQuestion, addOption, updateOption, deleteOption }) {
  return (
    <div className="question-editor">
      <h4>Question {q.id}</h4>
      <TextField label="Title" value={q.title} onChange={(v) => updateQuestion(q.id, { title: v })} />
      <TextField label="Subtitle" value={q.subtitle} onChange={(v) => updateQuestion(q.id, { subtitle: v })} />

      <div className="options">
        <span className="field-label">Options (min 2)</span>
        {q.options.map((opt, i) => (
          <div key={i} className="option-row">
            <input type="text" value={opt} onChange={(e) => updateOption(q.id, i, e.target.value)} />
            <button type="button" disabled={q.options.length <= 2} onClick={() => deleteOption(q.id, i)}>
              Delete
            </button>
          </div>
        ))}
        <button type="button" onClick={() => addOption(q.id)}>+ Add option</button>
      </div>

      <Toggle
        label="Additional comments"
        checked={q.showComments}
        onChange={(v) => updateQuestion(q.id, { showComments: v })}
      />
      {q.showComments && <p className="hint">A comments box will show in the preview for this question.</p>}

      <div className="logic">
        <Toggle
          label="Add condition (logic)"
          checked={q.logic.enabled}
          onChange={(v) => updateQuestion(q.id, { logic: { ...q.logic, enabled: v } })}
        />
        {q.logic.enabled && (
          <div className="row">
            <SelectField
              label="If user picks"
              value={q.logic.ifOption}
              onChange={(v) => updateQuestion(q.id, { logic: { ...q.logic, ifOption: v } })}
              options={[{ value: '', label: 'Choose…' }, ...q.options.map((o) => ({ value: o, label: o }))]}
            />
            <SelectField
              label="Go to question"
              value={String(q.logic.goTo)}
              onChange={(v) => updateQuestion(q.id, { logic: { ...q.logic, goTo: Number(v) } })}
              options={questions.map((qq) => ({ value: String(qq.id), label: `Question ${qq.id}` }))}
            />
          </div>
        )}
      </div>

      <TextField
        label="Submit button text"
        value={q.submitButtonText}
        onChange={(v) => updateQuestion(q.id, { submitButtonText: v })}
      />
    </div>
  )
}

export default QuestionEditor
