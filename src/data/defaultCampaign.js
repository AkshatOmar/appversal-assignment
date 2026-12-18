// defaultCampaign — the ONE object for the whole app.
// Content edits it, Styling edits it, Preview only reads it.

export function makeQuestion(id) {
  return {
    id,
    title: `Question ${id}`,
    subtitle: 'Pick one option below.',
    options: ['Option 1', 'Option 2'],
    showComments: false,
    submitButtonText: 'Next',
    // Mock logic: if the user picks ifOption, jump to goTo (a question id).
    logic: { enabled: false, ifOption: '', goTo: id + 1 },
  }
}

const textStyle = (overrides = {}) => ({
  color: '#18181b',
  fontFamily: 'system-ui',
  fontSize: 15,
  fontWeight: 400,
  bold: false,
  italic: false,
  underline: false,
  textAlign: 'left',
  margin: { top: 0, bottom: 8, left: 0, right: 0 },
  ...overrides,
})

const defaultCampaign = {
  questions: [
    {
      ...makeQuestion(1),
      title: 'How satisfied are you with our service?',
      options: ['Very satisfied', 'Satisfied', 'Not satisfied'],
    },
    {
      ...makeQuestion(2),
      title: 'Would you recommend us to a friend?',
      subtitle: 'Pick one option below.',
      options: ['Yes', 'No'],
      showComments: true,
      submitButtonText: 'Submit',
    },
  ],
  styling: {
    backgroundColor: '#ffffff',
    cornerRadius: { topLeft: 12, topRight: 12, bottomLeft: 12, bottomRight: 12 },
    delaySeconds: 0,
    backdrop: { color: '#000000', opacity: 0.5 },
    questionTitle: textStyle({ fontSize: 20, fontWeight: 600, bold: true }),
    subtitle: textStyle({ color: '#52525b', fontSize: 14, margin: { top: 0, bottom: 16, left: 0, right: 0 } }),
    options: {
      layout: 'radio', // radio | checkbox | filled | alternative
      height: 44,
      bulletSpacing: 8,
      optionSpacing: 8,
      cornerRadius: 8,
      selected: {
        borderColor: '#18181b', textColor: '#18181b', backgroundColor: '#f4f4f5',
        borderWidth: 2, fontFamily: 'system-ui', fontSize: 15, fontWeight: 600,
        bold: false, italic: false, underline: false, textAlign: 'left',
      },
      unselected: {
        borderColor: '#e4e4e7', textColor: '#18181b', backgroundColor: '#ffffff',
        borderWidth: 1, fontFamily: 'system-ui', fontSize: 15, fontWeight: 400,
        bold: false, italic: false, underline: false, textAlign: 'left',
      },
    },
    comment: {
      borderColor: '#e4e4e7', textColor: '#18181b', backgroundColor: '#ffffff',
      borderWidth: 1, fontFamily: 'system-ui', fontSize: 14, fontWeight: 400,
      bold: false, italic: false, underline: false, textAlign: 'left',
    },
    ctaButton: {
      fullWidth: true, borderColor: '#18181b', textColor: '#ffffff', backgroundColor: '#18181b',
      fontFamily: 'system-ui', fontSize: 15, fontWeight: 600, bold: false, italic: false, underline: false,
      height: 44, width: 200, borderWidth: 1,
      cornerRadius: { topLeft: 8, topRight: 8, bottomLeft: 8, bottomRight: 8 },
      textAlign: 'center', margin: { top: 16, bottom: 0, left: 0, right: 0 },
    },
    crossButton: {
      enabled: true, style: 'circle', // default | circle | square | minimal
      color: '#18181b', fillColor: '#ffffff', strokeColor: '#e4e4e7', size: 28,
      margin: { top: 0, bottom: 0, left: 0, right: 0 },
    },
    thankYouTitle: textStyle({ fontSize: 22, fontWeight: 700, bold: true, textAlign: 'center', margin: { top: 12, bottom: 8, left: 0, right: 0 } }),
    thankYouSubtitle: textStyle({ color: '#52525b', fontSize: 14, textAlign: 'center', margin: { top: 0, bottom: 16, left: 0, right: 0 } }),
    thankYouImage: { width: 120, height: 120, margin: { top: 0, bottom: 12, left: 0, right: 0 } },
    thankYouButton: {
      fullWidth: true, borderColor: '#18181b', textColor: '#ffffff', backgroundColor: '#18181b',
      fontFamily: 'system-ui', fontSize: 15, fontWeight: 600, bold: false, italic: false, underline: false,
      height: 44, width: 200, borderWidth: 1, cornerRadius: 8,
      textAlign: 'center', margin: { top: 16, bottom: 0, left: 0, right: 0 },
    },
  },
  thankYou: {
    enabled: true,
    mediaUrl: '',
    mediaName: '',
    mediaType: 'image', // image | lottie
    title: 'Thank you!',
    subtitle: 'Your response has been recorded.',
    buttonText: 'Done',
    redirectType: 'none', // none | url
    redirectUrl: '',
  },
}

export default defaultCampaign
