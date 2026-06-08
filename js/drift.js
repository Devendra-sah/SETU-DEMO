// SETU Drift Predictor component
const { useState } = React;

const DriftPredictorTab = () => {
  const [river, setRiver] = useState('West Rapti');
  const [lat, setLat] = useState('28.050');
  const [lng, setLng] = useState('82.300');
  const [vehicleType, setVehicleType] = useState('Bus (8,000 kg)');
  const [timeSince, setTimeSince] = useState('62');
  const [calculated, setCalculated] = useState(false);

  const inputStyle = { marginBottom: 10, width: '100%' };
  const labelStyle = {
    display: 'block',
    fontSize: 11,
    fontWeight: 600,
    color: 'var(--text-secondary)',
    fontFamily: 'DM Sans',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    marginBottom: 4
  };

  return (
    <div>
      <div style={{ marginBottom: 16 }}>
        <div className="section-header" style={{ fontSize: 15, marginBottom: 4 }}>
          <window.WaveIcon size={16} color="var(--blue)" /> Drift Zone Predictor
        </div>
        <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>
          Probabilistic underwater object drift analysis using DHM real-time flow data
        </div>
      </div>
      <div className="two-col" style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
        {/* Left — Form 40% */}
        <div style={{ width: '40%', flexShrink: 0 }}>
          <div className="card" style={{ padding: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14, paddingBottom: 10, borderBottom: '1px solid var(--border)' }}>
              <window.WaveIcon size={18} color="var(--blue)" />
              <span style={{ fontFamily: 'DM Sans', fontWeight: 700, fontSize: 14, color: 'var(--navy)' }}>Drift Zone Calculator</span>
            </div>
            <div style={inputStyle}>
              <label style={labelStyle}>River</label>
              <select value={river} onChange={e => setRiver(e.target.value)}>
                <option>West Rapti</option>
                <option>Babai</option>
                <option>Tinau</option>
              </select>
            </div>
            <div style={inputStyle}>
              <label style={labelStyle}>Incident GPS Coordinates</label>
              <div style={{ display: 'flex', gap: 8 }}>
                <input type="number" value={lat} onChange={e => setLat(e.target.value)} placeholder="Latitude" style={{ width: '50%' }} />
                <input type="number" value={lng} onChange={e => setLng(e.target.value)} placeholder="Longitude" style={{ width: '50%' }} />
              </div>
            </div>
            <div style={inputStyle}>
              <label style={labelStyle}>Vehicle Type</label>
              <select value={vehicleType} onChange={e => setVehicleType(e.target.value)}>
                <option>Bus (8,000 kg)</option>
                <option>Truck (5,000 kg)</option>
                <option>Jeep/Car (1,500 kg)</option>
                <option>Motorcycle (200 kg)</option>
              </select>
            </div>
            <div style={inputStyle}>
              <label style={labelStyle}>Time Since Incident (minutes)</label>
              <input type="number" value={timeSince} onChange={e => setTimeSince(e.target.value)} />
            </div>
            <div style={{ marginBottom: 14 }}>
              <label style={labelStyle}>DHM Live Flow Data</label>
              <div style={{
                background: '#F0F7FB',
                border: '1px solid var(--border)',
                borderRadius: 6,
                padding: '8px 12px',
                fontFamily: 'IBM Plex Mono',
                fontSize: 11,
                color: 'var(--navy)',
                display: 'flex',
                alignItems: 'center',
                gap: 8
              }}>
                <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#1A7A4A', flexShrink: 0 }} />
                <span>West Rapti @ Kusum: <b>847 m³/s</b> | Data age: 2 min</span>
              </div>
            </div>
            <button
              onClick={() => setCalculated(true)}
              style={{ width: '100%', background: 'var(--navy)', color: 'white', padding: '10px 0', fontSize: 13, marginBottom: 10 }}
            >
              Run Drift Calculation
            </button>
            <div style={{
              background: '#F4F6F9',
              border: '1px solid var(--border)',
              borderRadius: 6,
              padding: '10px 12px',
              fontSize: 11,
              color: 'var(--text-secondary)',
              lineHeight: 1.6
            }}>
              Output is a probability zone, not a GPS coordinate. DHM data age and river geometry affect precision. Uncertainty radius widens with data age.
            </div>
            {/* Results */}
            {calculated && (
              <div className="card" style={{ marginTop: 12, padding: '12px 14px', background: '#F8FAFC' }}>
                <div style={{ fontFamily: 'IBM Plex Mono', fontSize: 11, lineHeight: 1.9, color: 'var(--text-primary)' }}>
                  <div style={{ fontWeight: 700, color: 'var(--navy)', fontSize: 12, marginBottom: 4, letterSpacing: '0.5px' }}>DRIFT CALCULATION RESULTS</div>
                  <div style={{ color: 'var(--border)', marginBottom: 4 }}>─────────────────────────</div>
                  <div>Estimated drift distance: <b>820 m</b></div>
                  <div>Flow velocity used: &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<b>1.8 m/s</b></div>
                  <div>Drift time applied: &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<b>62 min</b></div>
                  <div style={{ color: 'var(--border)', margin: '4px 0' }}>─────────────────────────</div>
                  <div style={{ borderLeft: '3px solid var(--red)', paddingLeft: 8, marginBottom: 4 }}>
                    <div style={{ color: 'var(--red)', fontWeight: 700 }}>RED ZONE (High probability)</div>
                    <div>Center: 28.043°N, 82.292°E</div>
                    <div>Radius: ±120 m</div>
                  </div>
                  <div style={{ color: 'var(--border)', margin: '4px 0' }}>─────────────────────────</div>
                  <div style={{ borderLeft: '3px solid var(--amber)', paddingLeft: 8, marginBottom: 4 }}>
                    <div style={{ color: 'var(--amber)', fontWeight: 700 }}>YELLOW ZONE (Possible)</div>
                    <div>Radius: ±300 m</div>
                  </div>
                  <div style={{ color: 'var(--border)', margin: '4px 0' }}>─────────────────────────</div>
                  <div>Data timestamp: 14:32 | Age: 2 min</div>
                  <div style={{ color: 'var(--green)', fontWeight: 700 }}>Confidence: HIGH (data &lt; 30 min old)</div>
                </div>
              </div>
            )}
          </div>
        </div>
        {/* Right — Map 60% */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <window.DriftMap showResults={calculated} />
          </div>
          <div style={{
            marginTop: 10,
            padding: '8px 14px',
            background: '#EEF5FF',
            border: '1px solid #BDD5EE',
            borderRadius: 6,
            display: 'flex',
            alignItems: 'center',
            gap: 8
          }}>
            <window.SearchIcon size={15} color="var(--navy)" />
            <span style={{ fontFamily: 'DM Sans', fontWeight: 700, fontSize: 12, color: 'var(--navy)' }}>
              Narrowed from 5 km blind search to 600 m priority zone
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

// Export to window
window.DriftPredictorTab = DriftPredictorTab;
