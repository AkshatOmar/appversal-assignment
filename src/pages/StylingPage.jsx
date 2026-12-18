import TextStyleEditor from '../components/TextStyleEditor.jsx'
import { ColorField, NumberField, Section, SelectField, Toggle } from '../components/fields.jsx'

// Styling tab. Every input calls updateStyling('path.to.field', value),
// which updates the same campaign object the preview reads.
function StylingPage({ campaign, updateStyling }) {
  const s = campaign.styling
  const set = (path, v) => updateStyling(path, v)
  const opt = s.options

  return (
    <div>
      <h2>Styling</h2>

      <Section title="Appearance">
        <ColorField label="Background color" value={s.backgroundColor} onChange={(v) => set('backgroundColor', v)} />
        <div className="row">
          <NumberField label="Corner top-left" value={s.cornerRadius.topLeft} onChange={(v) => set('cornerRadius.topLeft', v)} />
          <NumberField label="Corner top-right" value={s.cornerRadius.topRight} onChange={(v) => set('cornerRadius.topRight', v)} />
          <NumberField label="Corner bottom-left" value={s.cornerRadius.bottomLeft} onChange={(v) => set('cornerRadius.bottomLeft', v)} />
          <NumberField label="Corner bottom-right" value={s.cornerRadius.bottomRight} onChange={(v) => set('cornerRadius.bottomRight', v)} />
        </div>
        <NumberField label="Delay (seconds)" value={s.delaySeconds} onChange={(v) => set('delaySeconds', v)} min={0} max={10} />
        <ColorField label="Backdrop color" value={s.backdrop.color} onChange={(v) => set('backdrop.color', v)} />
        <NumberField label="Backdrop opacity (0–1)" value={s.backdrop.opacity} onChange={(v) => set('backdrop.opacity', v)} min={0} max={1} step={0.1} />
      </Section>

      <Section title="Question title">
        <TextStyleEditor title="Title style" value={s.questionTitle} path="questionTitle" onChange={set} />
      </Section>

      <Section title="Subtitle">
        <TextStyleEditor title="Subtitle style" value={s.subtitle} path="subtitle" onChange={set} />
      </Section>

      <Section title="Option list">
        <SelectField
          label="Option layout"
          value={opt.layout}
          onChange={(v) => set('options.layout', v)}
          options={[
            { value: 'radio', label: 'Radio style' },
            { value: 'checkbox', label: 'Checkbox style' },
            { value: 'filled', label: 'Filled option' },
            { value: 'alternative', label: 'Alternative layout' },
          ]}
        />
        <NumberField label="Option height (px)" value={opt.height} onChange={(v) => set('options.height', v)} />
        <NumberField label="Bullet spacing (px)" value={opt.bulletSpacing} onChange={(v) => set('options.bulletSpacing', v)} />
        <NumberField label="Option spacing (px)" value={opt.optionSpacing} onChange={(v) => set('options.optionSpacing', v)} />
        <NumberField label="Corner radius (px)" value={opt.cornerRadius} onChange={(v) => set('options.cornerRadius', v)} />

        <h4>Selected option</h4>
        <ColorField label="Border color" value={opt.selected.borderColor} onChange={(v) => set('options.selected.borderColor', v)} />
        <ColorField label="Text color" value={opt.selected.textColor} onChange={(v) => set('options.selected.textColor', v)} />
        <ColorField label="Background color" value={opt.selected.backgroundColor} onChange={(v) => set('options.selected.backgroundColor', v)} />
        <NumberField label="Border width" value={opt.selected.borderWidth} onChange={(v) => set('options.selected.borderWidth', v)} />
        <NumberField label="Font size" value={opt.selected.fontSize} onChange={(v) => set('options.selected.fontSize', v)} />

        <h4>Unselected option</h4>
        <ColorField label="Border color" value={opt.unselected.borderColor} onChange={(v) => set('options.unselected.borderColor', v)} />
        <ColorField label="Text color" value={opt.unselected.textColor} onChange={(v) => set('options.unselected.textColor', v)} />
        <ColorField label="Background color" value={opt.unselected.backgroundColor} onChange={(v) => set('options.unselected.backgroundColor', v)} />
        <NumberField label="Border width" value={opt.unselected.borderWidth} onChange={(v) => set('options.unselected.borderWidth', v)} />
        <NumberField label="Font size" value={opt.unselected.fontSize} onChange={(v) => set('options.unselected.fontSize', v)} />
      </Section>

      <Section title="Additional comment">
        <ColorField label="Border color" value={s.comment.borderColor} onChange={(v) => set('comment.borderColor', v)} />
        <ColorField label="Text color" value={s.comment.textColor} onChange={(v) => set('comment.textColor', v)} />
        <ColorField label="Background color" value={s.comment.backgroundColor} onChange={(v) => set('comment.backgroundColor', v)} />
        <NumberField label="Border width" value={s.comment.borderWidth} onChange={(v) => set('comment.borderWidth', v)} />
        <NumberField label="Font size" value={s.comment.fontSize} onChange={(v) => set('comment.fontSize', v)} />
      </Section>

      <Section title="CTA button">
        <Toggle label="Occupy full width" checked={s.ctaButton.fullWidth} onChange={(v) => set('ctaButton.fullWidth', v)} />
        <ColorField label="Border color" value={s.ctaButton.borderColor} onChange={(v) => set('ctaButton.borderColor', v)} />
        <ColorField label="Text color" value={s.ctaButton.textColor} onChange={(v) => set('ctaButton.textColor', v)} />
        <ColorField label="Background color" value={s.ctaButton.backgroundColor} onChange={(v) => set('ctaButton.backgroundColor', v)} />
        <NumberField label="Font size" value={s.ctaButton.fontSize} onChange={(v) => set('ctaButton.fontSize', v)} />
        <NumberField label="Height (px)" value={s.ctaButton.height} onChange={(v) => set('ctaButton.height', v)} />
        <NumberField label="Width (px, if not full width)" value={s.ctaButton.width} onChange={(v) => set('ctaButton.width', v)} />
        <NumberField label="Border width" value={s.ctaButton.borderWidth} onChange={(v) => set('ctaButton.borderWidth', v)} />
        <div className="row">
          <NumberField label="Radius TL" value={s.ctaButton.cornerRadius.topLeft} onChange={(v) => set('ctaButton.cornerRadius.topLeft', v)} />
          <NumberField label="Radius TR" value={s.ctaButton.cornerRadius.topRight} onChange={(v) => set('ctaButton.cornerRadius.topRight', v)} />
          <NumberField label="Radius BL" value={s.ctaButton.cornerRadius.bottomLeft} onChange={(v) => set('ctaButton.cornerRadius.bottomLeft', v)} />
          <NumberField label="Radius BR" value={s.ctaButton.cornerRadius.bottomRight} onChange={(v) => set('ctaButton.cornerRadius.bottomRight', v)} />
        </div>
        <SelectField
          label="Alignment" value={s.ctaButton.textAlign}
          onChange={(v) => set('ctaButton.textAlign', v)}
          options={[{ value: 'left', label: 'Left' }, { value: 'center', label: 'Center' }, { value: 'right', label: 'Right' }]}
        />
      </Section>

      <Section title="Cross button">
        <Toggle label="Enable cross button" checked={s.crossButton.enabled} onChange={(v) => set('crossButton.enabled', v)} />
        {s.crossButton.enabled && (
          <>
            <SelectField
              label="Style" value={s.crossButton.style} onChange={(v) => set('crossButton.style', v)}
              options={[
                { value: 'default', label: 'Default ×' },
                { value: 'circle', label: 'Circle' },
                { value: 'square', label: 'Square' },
                { value: 'minimal', label: 'Minimal' },
              ]}
            />
            <ColorField label="Cross color" value={s.crossButton.color} onChange={(v) => set('crossButton.color', v)} />
            <ColorField label="Fill color" value={s.crossButton.fillColor} onChange={(v) => set('crossButton.fillColor', v)} />
            <ColorField label="Stroke color" value={s.crossButton.strokeColor} onChange={(v) => set('crossButton.strokeColor', v)} />
            <NumberField label="Size (px)" value={s.crossButton.size} onChange={(v) => set('crossButton.size', v)} />
          </>
        )}
      </Section>

      <Section title="Thank You page styling">
        <TextStyleEditor title="Thank You title" value={s.thankYouTitle} path="thankYouTitle" onChange={set} />
        <TextStyleEditor title="Thank You subtitle" value={s.thankYouSubtitle} path="thankYouSubtitle" onChange={set} />
        <h4>Image</h4>
        <NumberField label="Width (px)" value={s.thankYouImage.width} onChange={(v) => set('thankYouImage.width', v)} />
        <NumberField label="Height (px)" value={s.thankYouImage.height} onChange={(v) => set('thankYouImage.height', v)} />
        <h4>Thank You button</h4>
        <Toggle label="Full width" checked={s.thankYouButton.fullWidth} onChange={(v) => set('thankYouButton.fullWidth', v)} />
        <ColorField label="Border color" value={s.thankYouButton.borderColor} onChange={(v) => set('thankYouButton.borderColor', v)} />
        <ColorField label="Text color" value={s.thankYouButton.textColor} onChange={(v) => set('thankYouButton.textColor', v)} />
        <ColorField label="Background color" value={s.thankYouButton.backgroundColor} onChange={(v) => set('thankYouButton.backgroundColor', v)} />
        <NumberField label="Font size" value={s.thankYouButton.fontSize} onChange={(v) => set('thankYouButton.fontSize', v)} />
        <NumberField label="Height (px)" value={s.thankYouButton.height} onChange={(v) => set('thankYouButton.height', v)} />
        <NumberField label="Corner radius" value={s.thankYouButton.cornerRadius} onChange={(v) => set('thankYouButton.cornerRadius', v)} />
      </Section>
    </div>
  )
}

export default StylingPage
