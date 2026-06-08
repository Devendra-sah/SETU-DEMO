// SETU Icons and Badges module
const { useState, useEffect } = React;

const MapPinIcon = ({ size = 18, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);

const AlertIcon = ({ size = 18, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
    <line x1="12" y1="9" x2="12" y2="13"/>
    <line x1="12" y1="17" x2="12.01" y2="17"/>
  </svg>
);

const BoatIcon = ({ size = 18, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 20 L12 4 L22 20 Z"/>
    <path d="M2 20 Q12 16 22 20"/>
    <line x1="12" y1="4" x2="12" y2="14"/>
  </svg>
);

const PersonIcon = ({ size = 18, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);

const CheckIcon = ({ size = 18, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
    <polyline points="22 4 12 14.01 9 11.01"/>
  </svg>
);

const ClockIcon = ({ size = 18, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

const WaveIcon = ({ size = 18, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 12 Q5 8 8 12 Q11 16 14 12 Q17 8 20 12 Q21.5 14 22 12"/>
    <path d="M2 17 Q5 13 8 17 Q11 21 14 17 Q17 13 20 17"/>
  </svg>
);

const SearchIcon = ({ size = 18, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/>
    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

const AssignIcon = ({ size = 18, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/>
    <polyline points="12 5 19 12 12 19"/>
    <circle cx="5" cy="12" r="2" fill={color} stroke="none"/>
  </svg>
);

const RadioIcon = ({ size = 18, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12.55a11 11 0 0 1 14.08 0"/>
    <path d="M1.42 9a16 16 0 0 1 21.16 0"/>
    <path d="M8.53 16.11a6 6 0 0 1 6.95 0"/>
    <circle cx="12" cy="20" r="1" fill={color}/>
  </svg>
);

const PlayIcon = ({ size = 18, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} stroke="none">
    <polygon points="5 3 19 12 5 21 5 3"/>
  </svg>
);

const ShieldIcon = ({ size = 28, color = 'white' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    <polyline points="9 12 11 14 15 10"/>
  </svg>
);

const LiveBadge = () => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
    <div style={{
      width: 8,
      height: 8,
      borderRadius: '50%',
      background: '#FF3B3B',
      animation: 'livePulse 1.2s ease-in-out infinite',
      flexShrink: 0
    }} />
    <span style={{ color: '#FF3B3B', fontFamily: 'IBM Plex Mono', fontWeight: 600, fontSize: 11, letterSpacing: 1 }}>LIVE</span>
  </div>
);

const StatusBadge = ({ status }) => {
  const map = {
    'ACTIVE':    'badge badge-red',
    'MONITORING':'badge badge-amber',
    'AVAILABLE': 'badge badge-green',
    'DEPLOYED':  'badge badge-amber',
    'EN ROUTE':  'badge badge-amber',
    'STANDBY':   'badge badge-gray',
    'ON-SITE':   'badge badge-blue',
    'RESOLVED':  'badge badge-green',
    'PENDING':   'badge badge-amber',
    'HIGH CONFIDENCE': 'badge badge-green',
  };
  const cls = map[status?.toUpperCase()] || 'badge badge-gray';
  return <span className={cls}>{status}</span>;
};

// Export all components globally
window.MapPinIcon = MapPinIcon;
window.AlertIcon = AlertIcon;
window.BoatIcon = BoatIcon;
window.PersonIcon = PersonIcon;
window.CheckIcon = CheckIcon;
window.ClockIcon = ClockIcon;
window.WaveIcon = WaveIcon;
window.SearchIcon = SearchIcon;
window.AssignIcon = AssignIcon;
window.RadioIcon = RadioIcon;
window.PlayIcon = PlayIcon;
window.ShieldIcon = ShieldIcon;
window.LiveBadge = LiveBadge;
window.StatusBadge = StatusBadge;
