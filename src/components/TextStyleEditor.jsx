import { ColorField, NumberField, SelectField, Toggle } from './fields.jsx'

// Edits one text style object: { color, fontFamily, fontSize, fontWeight,
// bold, italic, underline, textAlign, margin: {top,bottom,left,right} }
// `path` is the dot path in styling, e.g. 'questionTitle'.
// `onChange` is updateStyling(path + '.' + field, value).
function TextStyleEditor({ title, value, path, onChange }) {
  const set = (field, v) => onChange(`${path}.${field}`, v)
  const setMargin = (side, v) => onChange(`${path}.margin.${side}`, v)

  return (
    <div className="text-style">
      <h4>{title}</h4>
      <ColorField label="Color" value={value.color} onChange={(v) => set('color', v)} />
      <SelectField
        label="Font family"
        value={value.fontFamily}
        onChange={(v) => set('fontFamily', v)}
        options={[
          { value: 'system-ui', label: 'System' },
          { value: 'Arial, sans-serif', label: 'Arial' },
          { value: 'Georgia, serif', label: 'Georgia' },
          { value: "'Courier New', monospace", label: 'Courier New' },
        ]}
      />
      <NumberField label="Font size (px)" value={value.fontSize} onChange={(v) => set('fontSize', v)} min={10} max={40} />
      <NumberField label="Font weight" value={value.fontWeight} onChange={(v) => set('fontWeight', v)} min={100} max={900} step={100} />
      <div className="row">
        <Toggle label="Bold" checked={value.bold} onChange={(v) => set('bold', v)} />
        <Toggle label="Italic" checked={value.italic} onChange={(v) => set('italic', v)} />
        <Toggle label="Underline" checked={value.underline} onChange={(v) => set('underline', v)} />
      </div>
      <SelectField
        label="Alignment"
        value={value.textAlign}
        onChange={(v) => set('textAlign', v)}
        options={[
          { value: 'left', label: 'Left' },
          { value: 'center', label: 'Center' },
          { value: 'right', label: 'Right' },
        ]}
      />
      <div className="row">
        <NumberField label="Margin top" value={value.margin.top} onChange={(v) => setMargin('top', v)} />
        <NumberField label="Margin bottom" value={value.margin.bottom} onChange={(v) => setMargin('bottom', v)} />
        <NumberField label="Margin left" value={value.margin.left} onChange={(v) => setMargin('left', v)} />
        <NumberField label="Margin right" value={value.margin.right} onChange={(v) => setMargin('right', v)} />
      </div>
    </div>
  )
}

// Turns a text style object into a React inline style for the preview.
export function textStyleToCss(s) {
  return {
    color: s.color,
    fontFamily: s.fontFamily,
    fontSize: s.fontSize,
    fontWeight: s.bold ? 700 : s.fontWeight,
    fontStyle: s.italic ? 'italic' : 'normal',
    textDecoration: s.underline ? 'underline' : 'none',
    textAlign: s.textAlign,
    marginTop: s.margin.top,
    marginBottom: s.margin.bottom,
    marginLeft: s.margin.left,
    marginRight: s.margin.right,
  }
}

export default TextStyleEditor
