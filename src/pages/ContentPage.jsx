import QuestionEditor from '../components/QuestionEditor.jsx'
import { NumberField, Section, SelectField, TextField, Toggle } from '../components/fields.jsx'

// Content tab: Introduction + one editor per question + Thank You.
function ContentPage({ campaign, setNumberOfPages, updateQuestion, addOption, updateOption, deleteOption, updateThankYou }) {
  const ty = campaign.thankYou

  const handleMedia = (file) => {
    if (!file) return
    const isLottie = file.name.toLowerCase().endsWith('.json')
    updateThankYou({
      mediaUrl: URL.createObjectURL(file),
      mediaName: file.name,
      mediaType: isLottie ? 'lottie' : 'image',
    })
  }

  return (
    <div>
      <h2>Content</h2>

      <Section title="Introduction">
        <NumberField label="Number of survey pages" value={campaign.questions.length} onChange={setNumberOfPages} min={1} max={10} />
        <p className="hint">Each page is one question. Change the number to add or remove questions.</p>
      </Section>

      {campaign.questions.map((q) => (
        <QuestionEditor
          key={q.id}
          q={q}
          questions={campaign.questions}
          updateQuestion={updateQuestion}
          addOption={addOption}
          updateOption={updateOption}
          deleteOption={deleteOption}
        />
      ))}

      <Section title="Thank You Page">
        <Toggle label="Enable Thank You page" checked={ty.enabled} onChange={(v) => updateThankYou({ enabled: v })} />
        {ty.enabled && (
          <>
            <label className="field">
              <span>Upload media (PNG, JPG, JPEG, GIF, Lottie .json)</span>
              <input type="file" accept=".png,.jpg,.jpeg,.gif,.json" onChange={(e) => handleMedia(e.target.files[0])} />
            </label>
            {ty.mediaName && <p className="hint">Uploaded: {ty.mediaName}</p>}
            <TextField label="Title" value={ty.title} onChange={(v) => updateThankYou({ title: v })} />
            <TextField label="Subtitle" value={ty.subtitle} onChange={(v) => updateThankYou({ subtitle: v })} />
            <TextField label="CTA button text" value={ty.buttonText} onChange={(v) => updateThankYou({ buttonText: v })} />
            <SelectField
              label="Redirect"
              value={ty.redirectType}
              onChange={(v) => updateThankYou({ redirectType: v })}
              options={[
                { value: 'none', label: 'No redirect' },
                { value: 'url', label: 'URL' },
              ]}
            />
            {ty.redirectType === 'url' && (
              <TextField label="Redirect URL" value={ty.redirectUrl} placeholder="https://example.com" onChange={(v) => updateThankYou({ redirectUrl: v })} />
            )}
          </>
        )}
      </Section>
    </div>
  )
}

export default ContentPage
