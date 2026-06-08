// SETU War Room component
const { useState, useEffect, useRef, useCallback } = React;

const WarRoomTab = () => {
  const feedRef = useRef(null);
  const [resources, setResources] = useState([
    { id: 1, agency: 'APF Butwal', asset: 'Boat', count: 2, status: 'Available', location: 'Butwal', flash: false },
    { id: 2, agency: 'Nepal Army Bhairahawa', asset: 'Boat', count: 1, status: 'Deployed', location: 'En route', flash: false },
    { id: 3, agency: 'District Police Dang', asset: 'Personnel', count: 12, status: 'Active', location: 'On-site', flash: false },
    { id: 4, agency: 'APF Tulsipur', asset: 'Vehicle', count: 3, status: 'Available', location: 'Tulsipur', flash: false },
    { id: 5, agency: 'Local Gov Dang', asset: 'Medical Unit', count: 1, status: 'Standby', location: 'Ghorahi', flash: false },
  ]);
  const [activityFeed, setActivityFeed] = useState([
    { id: 1, time: '14:36', msg: 'APF Boat assigned to West Rapti red zone (Commander Thapa)' },
    { id: 2, time: '14:35', msg: 'Drift prediction complete: red zone 820m downstream' },
    { id: 3, time: '14:34', msg: 'Incident logged: West Rapti bus, 30 passengers' },
    { id: 4, time: '14:34', msg: 'APF Butwal notified automatically' },
    { id: 5, time: '14:34', msg: 'Army Bhairahawa notified automatically' },
    { id: 6, time: '13:50', msg: 'Monitoring: Babai river levels elevated' },
  ]);
  const [demoRunning, setDemoRunning] = useState(false);
  const [incidentPulsing, setIncidentPulsing] = useState(false);
  const [feedFlash, setFeedFlash] = useState(false);
  const [resourceFlash, setResourceFlash] = useState(false);

  const runDemo = useCallback(() => {
    if (demoRunning) return;
    setDemoRunning(true);
    const steps = [
      () => {
        setFeedFlash(true);
        setActivityFeed(prev => [
          { id: Date.now(), time: '14:34', msg: 'Incident logged by Officer Karki: West Rapti bus, Dang' },
          ...prev
        ]);
        setTimeout(() => setFeedFlash(false), 600);
      },
      () => {
        setIncidentPulsing(true);
        setTimeout(() => setIncidentPulsing(false), 2000);
      },
      () => {
        setFeedFlash(true);
        setActivityFeed(prev => [
          { id: Date.now(), time: '14:34', msg: 'APF Butwal and Army Bhairahawa notified' },
          ...prev
        ]);
        setTimeout(() => setFeedFlash(false), 600);
      },
      () => {
        setFeedFlash(true);
        setActivityFeed(prev => [
          { id: Date.now(), time: '14:35', msg: 'Drift calculation complete: red zone 820m downstream' },
          ...prev
        ]);
        setTimeout(() => setFeedFlash(false), 600);
      },
      () => {
        setResourceFlash(true);
        setResources(prev => prev.map(r =>
          r.id === 1 ? { ...r, status: 'Deployed', location: 'En route', flash: true } : r
        ));
        setTimeout(() => {
          setResourceFlash(false);
          setResources(prev => prev.map(r => ({ ...r, flash: false })));
        }, 600);
      },
      () => {
        setFeedFlash(true);
        setActivityFeed(prev => [
          { id: Date.now(), time: '14:36', msg: 'APF boat assigned to red zone by Commander Thapa' },
          ...prev
        ]);
        setTimeout(() => setFeedFlash(false), 600);
        setDemoRunning(false);
      },
    ];
    steps.forEach((step, i) => {
      setTimeout(step, i * 2000);
    });
  }, [demoRunning]);

  const statusBadgeStyle = (status) => {
    const s = status?.toLowerCase();
    if (s === 'available') return 'badge badge-green';
    if (s === 'deployed' || s === 'en route') return 'badge badge-amber';
    if (s === 'active') return 'badge badge-blue';
    if (s === 'standby') return 'badge badge-gray';
    return 'badge badge-gray';
  };

  return (
    <div>
      {/* Tab header */}
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16, flexWrap:'wrap', gap:8 }}>
        <div>
          <div className="section-header" style={{ fontSize:15, marginBottom:2 }}>
            <window.AlertIcon size={16} color="#C0392B" /> War Room — Active Operations
          </div>
          <div style={{ fontSize:12, color:'var(--text-secondary)', marginTop:4 }}>
            Incident Command Centre · Lumbini Province · NPT 14:36
          </div>
        </div>
        <button
          onClick={runDemo}
          disabled={demoRunning}
          style={{
            background: demoRunning ? '#607D8B' : 'var(--navy)',
            color: 'white',
            padding: '8px 16px',
            fontSize: 13,
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            border: 'none'
          }}
        >
          <window.PlayIcon size={14} color="white" />
          {demoRunning ? 'Running...' : 'Run Demo Scenario'}
        </button>
      </div>
      {/* Two-column layout */}
      <div className="two-col" style={{ display:'flex', gap:16, alignItems:'flex-start' }}>
        {/* Left — Map 65% */}
        <div style={{ width:'65%', flexShrink:0 }}>
          <div className="card" style={{ padding:0, overflow:'hidden' }}>
            <window.WarRoomMap incidentPulsing={incidentPulsing} />
          </div>
          <div style={{
            background:'var(--navy)',
            color:'var(--navy-light)',
            fontFamily:'IBM Plex Mono',
            fontSize:11,
            padding:'6px 12px',
            borderRadius:'0 0 8px 8px',
            marginTop:0,
            display:'flex',
            justifyContent:'space-between',
            alignItems:'center',
            flexWrap:'wrap',
            gap:4
          }}>
            <span>Last sync: 14:36:22</span>
            <span>DHM River Watch: West Rapti Station</span>
            <span style={{ color:'#5EE08A' }}>Data age: 2 min</span>
          </div>
        </div>
        {/* Right — panels 35% */}
        <div style={{ flex:1, display:'flex', flexDirection:'column', gap:12, minWidth:0 }}>
          {/* Active Incidents */}
          <div className="card" style={{ padding:'12px 14px' }}>
            <div className="section-header" style={{ marginBottom:10 }}>
              <window.AlertIcon size={14} color="var(--blue)" /> Active Incidents
            </div>
            <div className="scroll-panel" style={{ maxHeight:210 }}>
              {[
                {
                  id: 1, title: 'West Rapti — Bus Incident', time: '14:34',
                  loc: 'Dang', desc: '30 persons', status: 'ACTIVE',
                  borderColor: 'var(--red)', icon: <window.AlertIcon size={16} color="var(--red)" />
                },
                {
                  id: 2, title: 'Babai River — Road Erosion', time: '13:50',
                  loc: 'Banke', desc: 'Infrastructure', status: 'MONITORING',
                  borderColor: 'var(--amber)', icon: <window.WaveIcon size={16} color="var(--amber)" />
                }
              ].map(inc => (
                <div key={inc.id} style={{
                  borderLeft: `3px solid ${inc.borderColor}`,
                  padding: '8px 10px',
                  background: '#FAFBFC',
                  borderRadius: '0 6px 6px 0',
                  marginBottom: 8,
                  border: `1px solid var(--border)`,
                  borderLeftColor: inc.borderColor,
                  borderLeftWidth: 3
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 4 }}>
                    <div style={{ display: 'flex', gap: 6, alignItems: 'flex-start', flex: 1, minWidth: 0 }}>
                      {inc.icon}
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontWeight: 600, fontSize: 12, color: 'var(--text-primary)', lineHeight: 1.3 }}>{inc.title}</div>
                        <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginTop: 2, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                          <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><window.ClockIcon size={11} color="var(--text-secondary)"/>{inc.time}</span>
                          <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><window.MapPinIcon size={11} color="var(--text-secondary)"/>{inc.loc}</span>
                          <span>{inc.desc}</span>
                        </div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4, flexShrink: 0 }}>
                      <window.StatusBadge status={inc.status} />
                      <button style={{ background: 'var(--navy)', color: 'white', padding: '3px 8px', fontSize: 10, display: 'flex', alignItems: 'center', gap: 3 }}>
                        <window.AssignIcon size={10} color="white" /> Assign
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Resource Board */}
          <div className="card" style={{ padding: '12px 14px' }}>
            <div className="section-header" style={{ marginBottom: 10 }}>
              <window.BoatIcon size={14} color="var(--blue)" /> Resource Board
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 11 }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid var(--border)' }}>
                    {['Agency', 'Asset', 'Ct', 'Status', 'Location'].map(h => (
                      <th key={h} style={{ padding: '5px 6px', textAlign: 'left', color: 'var(--text-secondary)', fontFamily: 'DM Sans', fontWeight: 600, fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.5px', whiteSpace: 'nowrap' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {resources.map(r => (
                    <tr
                      key={r.id}
                      className={r.flash ? 'flash-highlight' : ''}
                      style={{ borderBottom: '1px solid var(--border)', transition: 'background 0.3s' }}
                    >
                      <td style={{ padding: '6px 6px', fontWeight: 500, fontSize: 11, color: 'var(--text-primary)', maxWidth: 100, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.agency}</td>
                      <td style={{ padding: '6px 6px', color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>{r.asset}</td>
                      <td style={{ padding: '6px 6px', color: 'var(--text-secondary)', textAlign: 'center' }}>{r.count}</td>
                      <td style={{ padding: '6px 6px' }}>
                        <span className={statusBadgeStyle(r.status)}>{r.status}</span>
                      </td>
                      <td style={{ padding: '6px 6px', color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>{r.location}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          {/* Resource Availability Chart */}
          <div className="card" style={{ padding: '12px 14px' }}>
            <div className="section-header" style={{ marginBottom: 6 }}>
              <window.BoatIcon size={14} color="var(--blue)" /> Resource Availability (Recharts)
            </div>
            <window.ResourceChart />
          </div>
          {/* Activity Feed */}
          <div className="card" style={{ padding: '12px 14px' }}>
            <div className="section-header" style={{ marginBottom: 10 }}>
              <window.RadioIcon size={14} color="var(--blue)" /> Activity Feed
            </div>
            <div
              ref={feedRef}
              className="scroll-panel"
              style={{ maxHeight: 200, display: 'flex', flexDirection: 'column', gap: 6 }}
            >
              {activityFeed.map((entry, i) => (
                <div
                  key={entry.id}
                  className={i === 0 && feedFlash ? 'flash-highlight' : ''}
                  style={{
                    display: 'flex',
                    gap: 8,
                    alignItems: 'flex-start',
                    padding: '5px 6px',
                    borderRadius: 4,
                    background: i === 0 ? '#F8FAFC' : 'transparent',
                    transition: 'background 0.3s'
                  }}
                >
                  <window.RadioIcon size={13} color="var(--blue)" />
                  <span style={{ fontFamily: 'IBM Plex Mono', fontSize: 10, color: 'var(--navy)', fontWeight: 600, whiteSpace: 'nowrap', flexShrink: 0 }}>{entry.time}</span>
                  <span style={{ fontSize: 11, color: 'var(--text-primary)', lineHeight: 1.4 }}>{entry.msg}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Export to window
window.WarRoomTab = WarRoomTab;
