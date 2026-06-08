// SETU Maps & Charts module
const { useRef, useEffect } = React;


const WarRoomMap = ({ incidentPulsing }) => {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);

  useEffect(() => {
    const initMap = () => {
      if (mapInstanceRef.current) return;
      if (!window.L || !mapRef.current) return;

      const L = window.L;
      const map = L.map(mapRef.current, { zoomControl: true, scrollWheelZoom: true });
      mapInstanceRef.current = map;

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19
      }).addTo(map);

      map.setView([28.05, 82.30], 10);

      // River overlays
      const riverStyle = { color: '#0077B6', weight: 3, opacity: 0.6 };

      const westRapti = L.polyline([
        [28.05, 82.30],[28.06, 82.10],[28.08, 81.90],[28.07, 81.70],[28.05, 81.50]
      ], riverStyle).addTo(map);
      westRapti.bindTooltip('West Rapti River', { permanent: false, direction: 'top' });

      const babai = L.polyline([
        [28.35, 81.80],[28.25, 82.00],[28.15, 82.20],[28.00, 82.35],[27.85, 82.50]
      ], { ...riverStyle, color: '#0096C7' }).addTo(map);
      babai.bindTooltip('Babai River', { permanent: false, direction: 'top' });

      const tinau = L.polyline([
        [27.70, 83.20],[27.65, 83.40],[27.60, 83.55],[27.55, 83.70]
      ], { ...riverStyle, color: '#023E8A' }).addTo(map);
      tinau.bindTooltip('Tinau River', { permanent: false, direction: 'top' });

      // Pulsing incident marker
      const incidentIcon = L.divIcon({
        className: '',
        html: `<div style="width:18px;height:18px;border-radius:50%;background:#C0392B;border:3px solid white;box-shadow:0 0 0 3px rgba(192,57,43,0.3);animation:incidentPulse 1.5s ease-out infinite;"></div>`,
        iconSize: [18, 18],
        iconAnchor: [9, 9]
      });

      const incidentMarker = L.marker([28.05, 82.30], { icon: incidentIcon }).addTo(map);
      incidentMarker.bindPopup(`
        <div style="font-family:'IBM Plex Sans',sans-serif;min-width:200px;">
          <div style="background:#1A3A5C;color:white;padding:8px 12px;font-weight:600;font-size:13px;border-radius:4px 4px 0 0;">
            INCIDENT — ACTIVE
          </div>
          <div style="padding:10px 12px;font-size:12px;line-height:1.7;color:#1C1C2E;">
            <b>Bus fell into West Rapti</b><br/>
            Time: 14:34 NPT<br/>
            Passengers: 30<br/>
            Status: <span style="color:#C0392B;font-weight:600;">ACTIVE SEARCH</span>
          </div>
        </div>
      `);

      // Agency markers
      const makeAgencyIcon = (color, label) => L.divIcon({
        className: '',
        html: `<div style="background:${color};color:white;font-family:'IBM Plex Mono',monospace;font-size:9px;font-weight:600;padding:3px 6px;border-radius:4px;white-space:nowrap;box-shadow:0 2px 4px rgba(0,0,0,0.3);border:1px solid rgba(255,255,255,0.3);">${label}</div>`,
        iconAnchor: [40, 12]
      });

      L.marker([27.70, 83.45], { icon: makeAgencyIcon('#0077B6', 'APF BUTWAL') }).addTo(map)
        .bindPopup('<div style="padding:8px;font-family:IBM Plex Sans;font-size:12px;"><b>APF Butwal</b><br/>Status: Deployed<br/>2 boats available</div>');

      L.marker([27.51, 83.45], { icon: makeAgencyIcon('#556B2F', 'ARMY BHAIRAHAWA') }).addTo(map)
        .bindPopup('<div style="padding:8px;font-family:IBM Plex Sans;font-size:12px;"><b>Nepal Army Bhairahawa</b><br/>Status: En Route<br/>1 boat dispatched</div>');

      L.marker([28.05, 82.32], { icon: makeAgencyIcon('#1A3A5C', 'DIST. POLICE DANG') }).addTo(map)
        .bindPopup('<div style="padding:8px;font-family:IBM Plex Sans;font-size:12px;"><b>District Police Dang</b><br/>Status: Active On-site<br/>12 personnel</div>');

      // Search zones (ellipse approximations via circles)
      L.circle([28.04, 82.29], {
        radius: 600, color: '#C0392B', fillColor: '#C0392B',
        fillOpacity: 0.2, weight: 2, dashArray: '4,4'
      }).addTo(map).bindTooltip('RED ZONE — High Probability', { permanent: false });

      L.circle([28.04, 82.29], {
        radius: 1200, color: '#E67E22', fillColor: '#E67E22',
        fillOpacity: 0.1, weight: 1.5, dashArray: '6,4'
      }).addTo(map).bindTooltip('YELLOW ZONE — Possible', { permanent: false });
    };

    const t = setTimeout(initMap, 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <div ref={mapRef} className="map-container" style={{ width: '100%' }} />
  );
};

const DriftMap = ({ showResults }) => {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);

  useEffect(() => {
    const initMap = () => {
      if (mapInstanceRef.current) return;
      if (!window.L || !mapRef.current) return;

      const L = window.L;
      const map = L.map(mapRef.current, { zoomControl: true });
      mapInstanceRef.current = map;

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19
      }).addTo(map);

      map.setView([28.046, 82.296], 13);

      // Incident pin
      const incIcon = L.divIcon({
        className: '',
        html: `<div style="width:14px;height:14px;border-radius:50%;background:#C0392B;border:2px solid white;box-shadow:0 0 0 3px rgba(192,57,43,0.3);"></div>`,
        iconSize: [14, 14], iconAnchor: [7, 7]
      });
      L.marker([28.05, 82.30], { icon: incIcon }).addTo(map)
        .bindPopup('<b>Incident Point</b><br/>28.050°N, 82.300°E<br/>14:34 NPT');

      // Red zone
      L.circle([28.043, 82.292], {
        radius: 120, color: 'white', fillColor: '#C0392B',
        fillOpacity: 0.3, weight: 2
      }).addTo(map).bindTooltip('RED ZONE: ±120m radius', { permanent: false });

      // Yellow zone
      L.circle([28.043, 82.292], {
        radius: 300, color: '#E67E22', fillColor: '#E67E22',
        fillOpacity: 0.15, weight: 1.5, dashArray: '5,5'
      }).addTo(map).bindTooltip('YELLOW ZONE: ±300m radius', { permanent: false });

      // Dashed line from incident to red zone center
      L.polyline([[28.05, 82.30],[28.043, 82.292]], {
        color: '#1A3A5C', weight: 2, dashArray: '6,4', opacity: 0.8
      }).addTo(map);

      // Distance label
      const distLabel = L.divIcon({
        className: '',
        html: `<div style="font-family:'IBM Plex Mono',monospace;font-size:11px;font-weight:600;color:#1A3A5C;background:white;padding:2px 6px;border-radius:4px;border:1px solid #1A3A5C;">820 m</div>`,
        iconAnchor: [20, 10]
      });
      L.marker([28.046, 82.296], { icon: distLabel }).addTo(map);

      // North arrow (top-right corner)
      const northIcon = L.divIcon({
        className: '',
        html: `<div style="background:white;border:1px solid #DDE3EA;border-radius:4px;padding:4px 6px;font-family:'IBM Plex Mono',monospace;font-size:11px;font-weight:700;color:#1A3A5C;text-align:center;line-height:1;">N<br/>&#9650;</div>`,
        iconSize: [30, 40]
      });
      L.marker([28.057, 82.320], { icon: northIcon }).addTo(map);

      // Scale control
      L.control.scale({ imperial: false }).addTo(map);
    };

    const t = setTimeout(initMap, 60);
    return () => clearTimeout(t);
  }, []);

  return <div ref={mapRef} className="map-container" style={{ width: '100%' }} />;
};

const ResourceChart = () => {
  if (!window.Recharts) {
    return <div style={{ padding: 20, color: 'var(--text-secondary)', fontSize: 12 }}>Loading chart...</div>;
  }
  const { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } = window.Recharts;
  const data = [
    { name: 'APF Butwal', available: 2, deployed: 1 },
    { name: 'Army Bhairahawa', available: 3, deployed: 2 },
    { name: 'Police Dang', available: 5, deployed: 4 },
    { name: 'APF Tulsipur', available: 4, deployed: 0 },
    { name: 'Local Gov', available: 2, deployed: 1 },
  ];

  return (
    <div style={{ height: 160, width: '100%', marginTop: 10 }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#EEF0F4" />
          <XAxis dataKey="name" tick={{ fontFamily:'IBM Plex Sans', fontSize:9, fill:'#5A6A7A' }} />
          <YAxis tick={{ fontFamily:'IBM Plex Mono', fontSize:9, fill:'#5A6A7A' }} allowDecimals={false} />
          <Tooltip
            contentStyle={{ fontFamily:'IBM Plex Sans', fontSize:11, borderRadius:6, border:'1px solid #DDE3EA' }}
            cursor={{ fill:'rgba(0,119,182,0.05)' }}
          />
          <Legend wrapperStyle={{ fontFamily:'IBM Plex Sans', fontSize:10 }} />
          <Bar dataKey="available" name="Available" fill="#1A7A4A" radius={[3,3,0,0]} />
          <Bar dataKey="deployed" name="Deployed" fill="#E67E22" radius={[3,3,0,0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

// Export components globally
window.WarRoomMap = WarRoomMap;
window.DriftMap = DriftMap;
window.ResourceChart = ResourceChart;
