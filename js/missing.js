// SETU Missing Persons component
const { useState } = React;

const MissingPersonsTab = () => {
  const [formTab, setFormTab] = useState('missing');
  const [photoName, setPhotoName] = useState('');
  const [matchConfirmed, setMatchConfirmed] = useState(false);
  const [counters, setCounters] = useState({ total: 3, matched: 0, resolved: 0, pending: 3 });

  const handleConfirm = () => {
    setMatchConfirmed(true);
    setCounters({ total: 3, matched: 1, resolved: 1, pending: 2 });
  };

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
          <window.PersonIcon size={16} color="var(--blue)" /> Missing Persons Registry
        </div>
        <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>
          AI-assisted identity matching with field-found person records
        </div>
      </div>

      {/* Counters Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 12, marginBottom: 16 }}>
        {[
          { label: 'Total Reported', value: counters.total, color: 'var(--navy)' },
          { label: 'Pending Match', value: counters.pending, color: 'var(--amber)' },
          { label: 'Confirmed Matches', value: counters.matched, color: 'var(--blue)' },
          { label: 'Resolved Cases', value: counters.resolved, color: 'var(--green)' }
        ].map((c, i) => (
          <div key={i} className="card" style={{ padding: '10px 14px', borderLeft: `3px solid ${c.color}` }}>
            <div style={{ fontSize: 10, fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{c.label}</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-primary)', marginTop: 4, fontFamily: 'IBM Plex Mono' }}>{c.value}</div>
          </div>
        ))}
      </div>

      <div className="two-col" style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
        {/* Left — Form 45% */}
        <div style={{ width: '45%', flexShrink: 0 }}>
          {/* Sub-tabs */}
          <div style={{ display: 'flex', gap: 4, marginBottom: 12, background: 'var(--border)', borderRadius: 8, padding: 3, width: 'fit-content' }}>
            {[{ key: 'missing', label: 'Report Missing' }, { key: 'found', label: 'Log Found Person' }].map(t => (
              <button
                key={t.key}
                onClick={() => setFormTab(t.key)}
                style={{
                  padding: '5px 14px',
                  fontSize: 12,
                  background: formTab === t.key ? 'white' : 'transparent',
                  color: formTab === t.key ? 'var(--navy)' : 'var(--text-secondary)',
                  boxShadow: formTab === t.key ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                  border: 'none',
                  fontWeight: formTab === t.key ? 600 : 400,
                  filter: 'none'
                }}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="card" style={{ padding: '16px' }}>
            {formTab === 'missing' ? (
              <div>
                <div style={inputStyle}>
                  <label style={labelStyle}>Full Name</label>
                  <input type="text" placeholder="Full name of missing person" />
                </div>
                <div style={inputStyle}>
                  <label style={labelStyle}>Age</label>
                  <input type="number" placeholder="Age" />
                </div>
                <div style={inputStyle}>
                  <label style={labelStyle}>Last Known Location</label>
                  <input type="text" placeholder="e.g. Bus 42, Dang" />
                </div>
                <div style={inputStyle}>
                  <label style={labelStyle}>Relationship to Reporter</label>
                  <select>
                    <option>Parent</option><option>Spouse</option>
                    <option>Child</option><option>Sibling</option><option>Other</option>
                  </select>
                </div>
                <div style={inputStyle}>
                  <label style={labelStyle}>Photo (optional)</label>
                  <label style={{
                    display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer',
                    border: '1px dashed var(--border)', borderRadius: 6, padding: '10px 12px',
                    background: '#FAFBFC', fontSize: 12, color: 'var(--text-secondary)', transition: 'border-color 0.2s'
                  }}>
                    <input type="file" accept="image/*" style={{ display: 'none' }}
                      onChange={e => setPhotoName(e.target.files[0]?.name || '')} />
                    <window.PersonIcon size={16} color="var(--text-secondary)" />
                    {photoName || 'Upload photo — click to browse'}
                  </label>
                </div>
                <div style={inputStyle}>
                  <label style={labelStyle}>Additional Details</label>
                  <textarea rows={3} placeholder="Physical description, clothing, last seen time..." style={{ resize: 'vertical' }} />
                </div>
                <button style={{ width: '100%', background: 'var(--navy)', color: 'white', padding: '10px 0', fontSize: 13 }}>
                  Submit Report
                </button>
              </div>
            ) : (
              <div>
                <div style={inputStyle}>
                  <label style={labelStyle}>Description</label>
                  <textarea rows={4} placeholder="Approximate age, physical description, clothing, distinguishing features..." style={{ resize: 'vertical' }} />
                </div>
                <div style={inputStyle}>
                  <label style={labelStyle}>Current Location</label>
                  <input type="text" placeholder="Where is the person now?" />
                </div>
                <div style={inputStyle}>
                  <label style={labelStyle}>Condition</label>
                  <select>
                    <option>Conscious</option><option>Unconscious</option>
                    <option>Injured</option><option>Deceased</option>
                  </select>
                </div>
                <button style={{ width: '100%', background: 'var(--green)', color: 'white', padding: '10px 0', fontSize: 13 }}>
                  Log Found Person
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right — Match Board 55% */}
        <div style={{ flex: 1, minWidth: 0 }}>
          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
            <div className="section-header">
              <window.SearchIcon size={14} color="var(--blue)" /> Probable Matches
            </div>
            <span style={{
              background: matchConfirmed ? 'var(--navy)' : 'var(--green)', color: 'white', borderRadius: 100,
              padding: '2px 10px', fontSize: 11, fontWeight: 700, letterSpacing: '0.3px',
              whiteSpace: 'nowrap'
            }}>{matchConfirmed ? '0 PENDING CONFIRMATIONS' : '1 HIGH CONFIDENCE MATCH'}</span>
          </div>

          {/* High confidence match card */}
          <div className="card" style={{
            padding: '14px',
            marginBottom: 10,
            borderColor: matchConfirmed ? 'var(--green)' : '#A8D5B5',
            borderWidth: matchConfirmed ? 2 : 1,
            background: matchConfirmed ? '#F0FAF4' : 'var(--surface)',
            transition: 'all 0.4s ease'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              {matchConfirmed ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <window.CheckIcon size={16} color="var(--green)" />
                  <span style={{ fontWeight: 700, fontSize: 12, color: 'var(--green)', letterSpacing: '0.5px' }}>MATCH CONFIRMED</span>
                </div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{
                    background: 'var(--green)', color: 'white', padding: '2px 6px',
                    borderRadius: 4, fontSize: 10, fontWeight: 700
                  }}>94% CONFIDENCE MATCH</span>
                </div>
              )}
              <span style={{ fontSize: 11, color: 'var(--text-secondary)', fontFamily: 'IBM Plex Mono' }}>ID: #M-2083-49</span>
            </div>

            {/* Side-by-side comparison */}
            <div style={{ display: 'flex', gap: 12, borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', padding: '10px 0', marginBottom: 12 }}>
              {/* Reported Missing */}
              <div style={{ flex: 1, borderRight: '1px solid var(--border)', paddingRight: 8 }}>
                <div style={{ fontSize: 9, fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 4 }}>REPORTED MISSING</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--navy)' }}>Sita Thapa</div>
                <div style={{ fontSize: 11, color: 'var(--text-primary)', marginTop: 4 }}>
                  <div>Age/Gender: <b>24 / Female</b></div>
                  <div>Last Seen: <b>Kusum Bridge</b></div>
                  <div>Clothing: <span style={{ background: '#FFF0F0', border: '1px solid #FFE0E0', padding: '1px 4px', borderRadius: 3, fontSize: 10 }}>Red dress</span></div>
                  <div>Marks: <b>Silver bracelet</b></div>
                </div>
              </div>
              {/* Field Found */}
              <div style={{ flex: 1, paddingLeft: 4 }}>
                <div style={{ fontSize: 9, fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 4 }}>FOUND IN FIELD</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--green)' }}>Found Female #3</div>
                <div style={{ fontSize: 11, color: 'var(--text-primary)', marginTop: 4 }}>
                  <div>Age/Gender: <b>~23 / Female</b></div>
                  <div>Current Loc: <b>Kusum Shelter</b></div>
                  <div>Clothing: <span style={{ background: '#FFF0F0', border: '1px solid #FFE0E0', padding: '1px 4px', borderRadius: 3, fontSize: 10 }}>Red kurta</span></div>
                  <div>Marks: <b>Silver wristband</b></div>
                </div>
              </div>
            </div>

            {/* Confirmation actions */}
            {!matchConfirmed ? (
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  onClick={handleConfirm}
                  style={{ flex: 1, background: 'var(--green)', color: 'white', padding: '8px 0', fontSize: 12 }}
                >
                  Confirm Identity Match
                </button>
                <button style={{ background: 'transparent', border: '1px solid var(--border)', color: 'var(--text-secondary)', padding: '8px 12px', fontSize: 12 }}>
                  Not a Match
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>Status: <b>Resolved (Family Contacted)</b></span>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button style={{ background: 'var(--navy)', color: 'white', padding: '6px 12px', fontSize: 11 }}>
                    Call Family
                  </button>
                  <button style={{ background: 'white', border: '1px solid var(--border)', color: 'var(--navy)', padding: '6px 12px', fontSize: 11 }}>
                    Handover Slip
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Other Cases Table */}
          <div className="card" style={{ padding: '12px 14px' }}>
            <div className="section-header" style={{ marginBottom: 10 }}>
              <window.PersonIcon size={14} color="var(--blue)" /> Pending Matches (2 cases)
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 11 }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid var(--border)' }}>
                    <th style={{ padding: '5px', textAlign: 'left', color: 'var(--text-secondary)', fontWeight: 600 }}>Name</th>
                    <th style={{ padding: '5px', textAlign: 'left', color: 'var(--text-secondary)', fontWeight: 600 }}>Age</th>
                    <th style={{ padding: '5px', textAlign: 'left', color: 'var(--text-secondary)', fontWeight: 600 }}>Last Seen</th>
                    <th style={{ padding: '5px', textAlign: 'left', color: 'var(--text-secondary)', fontWeight: 600 }}>Best AI Match</th>
                    <th style={{ padding: '5px', textAlign: 'center', color: 'var(--text-secondary)', fontWeight: 600 }}>Confidence</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '8px 5px', fontWeight: 600 }}>Krishna Prasad</td>
                    <td style={{ padding: '8px 5px' }}>58</td>
                    <td style={{ padding: '8px 5px' }}>Babai Bridge</td>
                    <td style={{ padding: '8px 5px', color: 'var(--blue)' }}>Found Male #7</td>
                    <td style={{ padding: '8px 5px', textAlign: 'center' }}>
                      <span style={{ background: '#E6F4EA', color: 'var(--green)', padding: '2px 6px', borderRadius: 4, fontWeight: 600 }}>88%</span>
                    </td>
                  </tr>
                  <tr>
                    <td style={{ padding: '8px 5px', fontWeight: 600 }}>Hari Bahadur</td>
                    <td style={{ padding: '8px 5px' }}>31</td>
                    <td style={{ padding: '8px 5px' }}>Tinau Bank</td>
                    <td style={{ padding: '8px 5px', color: 'var(--blue)' }}>Found Male #4</td>
                    <td style={{ padding: '8px 5px', textAlign: 'center' }}>
                      <span style={{ background: '#FFF4E5', color: 'var(--amber)', padding: '2px 6px', borderRadius: 4, fontWeight: 600 }}>72%</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Export to window
window.MissingPersonsTab = MissingPersonsTab;
