import { useEffect, useState } from 'react'
import { textStyleToCss } from './TextStyleEditor.jsx'
import './PreviewPhone.css'

// Live preview. It only READS campaign — it never edits it.
// Local state (useState) is only for the preview itself:
// which question is showing, what is selected, is it closed, etc.
function PreviewPhone({ campaign }) {
  const { questions, styling, thankYou } = campaign
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState({}) // { questionId: option }
  const [comment, setComment] = useState('')
  const [showThankYou, setShowThankYou] = useState(false)
  const [closed, setClosed] = useState(false)
  const [visible, setVisible] = useState(styling.delaySeconds === 0)

  // Delay: hide the survey for delaySeconds, then show it.
  useEffect(() => {
    if (!styling.delaySeconds) { setVisible(true); return }
    setVisible(false)
    const t = setTimeout(() => setVisible(true), styling.delaySeconds * 1000)
    return () => clearTimeout(t)
  }, [styling.delaySeconds])

  // If the editor removes questions, keep the index in range.
  const safeIndex = Math.min(index, questions.length - 1)
  const q = questions[safeIndex]
  const picked = selected[q.id]
  const s = styling
  const cr = s.cornerRadius

  const hexToRgba = (hex, opacity) => {
    const n = hex.replace('#', '')
    const r = parseInt(n.slice(0, 2), 16)
    const g = parseInt(n.slice(2, 4), 16)
    const b = parseInt(n.slice(4, 6), 16)
    return `rgba(${r}, ${g}, ${b}, ${opacity})`
  }

  const goNext = () => {
    // Mock logic: if a condition matches the picked option, jump there.
    if (q.logic.enabled && q.logic.ifOption && picked === q.logic.ifOption) {
      const target = questions.findIndex((qq) => qq.id === q.logic.goTo)
      if (target >= 0) { setIndex(target); setComment(''); return }
    }
    if (safeIndex < questions.length - 1) {
      setIndex(safeIndex + 1)
      setComment('')
    } else if (thankYou.enabled) {
      setShowThankYou(true)
    } else {
      setShowThankYou(true) // no Thank You page: still show a simple end screen
    }
  }

  const optionStyle = (isSelected) => {
    const o = isSelected ? s.options.selected : s.options.unselected
    return {
      border: `${o.borderWidth}px solid ${o.borderColor}`,
      color: o.textColor,
      backgroundColor: o.backgroundColor,
      fontFamily: o.fontFamily,
      fontSize: o.fontSize,
      fontWeight: o.bold ? 700 : o.fontWeight,
      fontStyle: o.italic ? 'italic' : 'normal',
      textDecoration: o.underline ? 'underline' : 'none',
      textAlign: o.textAlign,
      minHeight: s.options.height,
      borderRadius: s.options.cornerRadius,
      marginBottom: s.options.optionSpacing,
    }
  }

  const ctaStyle = (b) => ({
    width: b.fullWidth ? '100%' : b.width,
    height: b.height,
    border: `${b.borderWidth}px solid ${b.borderColor}`,
    color: b.textColor,
    backgroundColor: b.backgroundColor,
    fontFamily: b.fontFamily,
    fontSize: b.fontSize,
    fontWeight: b.bold ? 700 : b.fontWeight,
    fontStyle: b.italic ? 'italic' : 'normal',
    borderRadius: typeof b.cornerRadius === 'number'
      ? b.cornerRadius
      : `${b.cornerRadius.topLeft}px ${b.cornerRadius.topRight}px ${b.cornerRadius.bottomRight}px ${b.cornerRadius.bottomLeft}px`,
    textAlign: b.textAlign,
    marginTop: b.margin.top,
    marginBottom: b.margin.bottom,
    cursor: 'pointer',
  })

  if (closed) {
    return (
      <div className="preview-wrap">
        <p>Preview closed.</p>
        <button type="button" onClick={() => { setClosed(false); setIndex(0); setShowThankYou(false) }}>Reopen survey</button>
      </div>
    )
  }

  if (!visible) {
    return <div className="preview-wrap"><p>Survey will appear in {styling.delaySeconds}s…</p></div>
  }

  return (
    <div className="preview-wrap" style={{ backgroundColor: hexToRgba(s.backdrop.color, s.backdrop.opacity) }}>
      <div
        className="phone"
        style={{
          backgroundColor: s.backgroundColor,
          borderTopLeftRadius: cr.topLeft,
          borderTopRightRadius: cr.topRight,
          borderBottomLeftRadius: cr.bottomLeft,
          borderBottomRightRadius: cr.bottomRight,
        }}
      >
        {s.crossButton.enabled && (
          <button
            type="button"
            className={`cross cross-${s.crossButton.style}`}
            style={{
              color: s.crossButton.color,
              backgroundColor: s.crossButton.fillColor,
              borderColor: s.crossButton.strokeColor,
              width: s.crossButton.size,
              height: s.crossButton.size,
              fontSize: s.crossButton.size * 0.6,
              marginTop: s.crossButton.margin.top,
              marginBottom: s.crossButton.margin.bottom,
            }}
            onClick={() => setClosed(true)}
            aria-label="Close"
          >
            ×
          </button>
        )}

        {showThankYou ? (
          <div className="thank-you">
            {thankYou.mediaUrl && thankYou.mediaType === 'image' && (
              <img
                src={thankYou.mediaUrl}
                alt={thankYou.mediaName}
                style={{
                  width: s.thankYouImage.width,
                  height: s.thankYouImage.height,
                  marginTop: s.thankYouImage.margin.top,
                  marginBottom: s.thankYouImage.margin.bottom,
                  objectFit: 'cover',
                }}
              />
            )}
            {thankYou.mediaUrl && thankYou.mediaType === 'lottie' && (
              <p className="lottie-box">Lottie: {thankYou.mediaName}</p>
            )}
            {thankYou.enabled ? (
              <>
                <h3 style={textStyleToCss(s.thankYouTitle)}>{thankYou.title}</h3>
                <p style={textStyleToCss(s.thankYouSubtitle)}>{thankYou.subtitle}</p>
                <button
                  type="button"
                  style={ctaStyle(s.thankYouButton)}
                  onClick={() => {
                    if (thankYou.redirectType === 'url' && thankYou.redirectUrl) window.open(thankYou.redirectUrl, '_blank')
                  }}
                >
                  {thankYou.buttonText}
                </button>
              </>
            ) : (
              <p>Survey completed. Thank you!</p>
            )}
          </div>
        ) : (
          <div>
            <p className="phone-label">Question {safeIndex + 1} of {questions.length}</p>
            <h3 style={textStyleToCss(s.questionTitle)}>{q.title}</h3>
            <p style={textStyleToCss(s.subtitle)}>{q.subtitle}</p>

            <div className={`options-list layout-${s.options.layout}`}>
              {q.options.map((opt) => {
                const isSelected = picked === opt
                return (
                  <button
                    key={opt}
                    type="button"
                    className={isSelected ? 'option selected' : 'option'}
                    style={optionStyle(isSelected)}
                    onClick={() => setSelected((prev) => ({ ...prev, [q.id]: opt }))}
                  >
                    <span className="bullet" style={{ marginRight: s.options.bulletSpacing }}>
                      {s.options.layout === 'checkbox' ? (isSelected ? '✓' : '') : ''}
                    </span>
                    {opt}
                  </button>
                )
              })}
            </div>

            {q.showComments && (
              <textarea
                className="comment-box"
                placeholder="Additional comments…"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                style={{
                  border: `${s.comment.borderWidth}px solid ${s.comment.borderColor}`,
                  color: s.comment.textColor,
                  backgroundColor: s.comment.backgroundColor,
                  fontFamily: s.comment.fontFamily,
                  fontSize: s.comment.fontSize,
                  textAlign: s.comment.textAlign,
                }}
              />
            )}

            <button type="button" style={ctaStyle(s.ctaButton)} onClick={goNext} disabled={!picked}>
              {q.submitButtonText}
            </button>
            {safeIndex > 0 && (
              <button type="button" className="back-btn" onClick={() => setIndex(safeIndex - 1)}>Back</button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default PreviewPhone
