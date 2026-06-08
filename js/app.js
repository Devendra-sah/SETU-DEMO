// SETU App container
const { useState, Component } = React;

// Error Boundary to prevent full-app crashes from a single tab
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, info) {
    console.error('SETU component error:', error, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          margin: '40px auto', maxWidth: 600, padding: '24px',
          background: '#F9DEDC', border: '2px solid #C0392B',
          borderRadius: 8, fontFamily: 'IBM Plex Sans, sans-serif'
        }}>
          <div style={{ fontWeight: 700, color: '#C0392B', fontSize: 14, marginBottom: 8 }}>
            ⚠ Component Error — {this.props.name || 'Tab'}
          </div>
          <pre style={{ fontSize: 11, color: '#5A0000', whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
            {this.state.error?.message || String(this.state.error)}
          </pre>
          <button
            onClick={() => this.setState({ hasError: false, error: null })}
            style={{ marginTop: 12, background: '#C0392B', color: 'white', padding: '6px 16px', fontSize: 12, border: 'none', borderRadius: 6, cursor: 'pointer' }}
          >
            Retry
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const App = () => {
  const [activeTab, setActiveTab] = useState('warroom');

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Navbar */}
      <nav className="navbar">
        {/* Left */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: '0 0 auto' }}>
          <img 
            src="download.png" 
            style={{ height: '36px', width: 'auto', display: 'block', borderRadius: '4px' }} 
            alt="Nepal Police Emblem" 
          />
          <div>
            <div style={{ color: 'white', fontWeight: 700, fontSize: 15, fontFamily: 'DM Sans', letterSpacing: '0.5px', lineHeight: 1.2 }}>SETU</div>
            <div style={{ color: '#90B4CE', fontSize: 9, fontFamily: 'IBM Plex Mono', fontWeight: 500 }}>HACK4SAFETY 2083</div>
          </div>
        </div>

        {/* Center Tabs */}
        <div style={{ display: 'flex', flex: 1, justifyContent: 'center' }}>
          {[
            { id: 'warroom', label: 'War Room' },
            { id: 'drift', label: 'Drift Predictor' },
            { id: 'missing', label: 'Missing Persons' }
          ].map(t => (
            <button
              key={t.id}
              className={`tab-btn ${activeTab === t.id ? 'active' : ''}`}
              onClick={() => setActiveTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Right */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: '0 0 auto' }}>
          {window.LiveBadge ? <window.LiveBadge /> : <div style={{ color: '#FF3B3B', fontWeight: 600 }}>LIVE</div>}
          <div style={{ textAlign: 'right' }}>
            <div style={{ color: 'white', fontSize: 12, fontWeight: 500, fontFamily: 'IBM Plex Sans' }}>Lumbini Province</div>
            <div style={{ color: '#90B4CE', fontSize: 10, fontFamily: 'IBM Plex Mono' }}>NPL · Province 5</div>
          </div>
          {window.RadioIcon ? <window.RadioIcon size={16} color="#90B4CE" /> : null}
        </div>
      </nav>

      {/* Main content */}
      <main style={{ flex: 1, padding: '20px', paddingTop: '76px', paddingBottom: '60px', maxWidth: '1600px', width: '100%', margin: '0 auto', boxSizing: 'border-box' }}>
        <ErrorBoundary name={activeTab}>
          {activeTab === 'warroom'  && window.WarRoomTab && <window.WarRoomTab />}
          {activeTab === 'drift'    && window.DriftPredictorTab && <window.DriftPredictorTab />}
          {activeTab === 'missing'  && window.MissingPersonsTab && <window.MissingPersonsTab />}
        </ErrorBoundary>
      </main>

      {/* Footer */}
      <footer className="footer" style={{ position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 100 }}>
        <span>Theme 1: Public Safety, Emergency &amp; Support</span>
        <span style={{ textAlign: 'center', fontWeight: 600, letterSpacing: '0.3px' }}>
          SETU &nbsp;|&nbsp; Hack4Safety 2083 &nbsp;|&nbsp; Lumbini Province Police Office &nbsp;|&nbsp; Built for Nepal Police
        </span>
        <span>Powered by DHM Nepal River Watch + OpenStreetMap</span>
      </footer>
    </div>
  );
};

// Render App
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
