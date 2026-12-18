import ContentPage from '../pages/ContentPage.jsx'
import StylingPage from '../pages/StylingPage.jsx'
import './EditorPanel.css'

// EditorPanel — the left side. Passes campaign + helpers down to
// whichever tab is open. It changes nothing itself.
function EditorPanel(props) {
  const { activeTab, onTabChange, campaign } = props
  return (
    <div className="editor-panel">
      <div className="tabs">
        <button className={activeTab === 'content' ? 'tab active' : 'tab'} onClick={() => onTabChange('content')}>
          Content
        </button>
        <button className={activeTab === 'styling' ? 'tab active' : 'tab'} onClick={() => onTabChange('styling')}>
          Styling
        </button>
      </div>

      {activeTab === 'content' ? <ContentPage {...props} /> : <StylingPage {...props} />}
    </div>
  )
}

export default EditorPanel
