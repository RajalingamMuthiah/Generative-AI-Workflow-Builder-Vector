// BaseNode.js
// Unified base component for all pipeline nodes.
// Handles the card chrome (header, body, handles) so individual nodes
// only need to supply content and handle config.

import { Handle } from 'reactflow';

/**
 * @param {object}   props
 * @param {string}   props.label        - Node type label shown in header
 * @param {string}  [props.headerColor] - CSS colour string for the header bar
 * @param {string}  [props.icon]        - Emoji / short text icon shown in header
 * @param {React.ReactNode} props.children - Body content rendered below the header
 * @param {Array}   [props.handles]     - Array of ReactFlow Handle descriptors:
 *   { type, position, id, style? }
 * @param {object}  [props.style]       - Extra styles applied to the outer wrapper
 */
export const BaseNode = ({
  label,
  headerColor = '#6366f1',
  icon,
  children,
  handles = [],
  style = {},
}) => {
  return (
    <div style={{ ...wrapperStyle, ...style }}>
      {/* ── Header ── */}
      <div style={{ ...headerStyle, background: headerColor }}>
        {icon && <span style={iconStyle}>{icon}</span>}
        <span style={labelStyle}>{label}</span>
      </div>

      {/* ── Body ── */}
      <div style={bodyStyle}>{children}</div>

      {/* ── Handles ── */}
      {handles.map((h, i) => (
        <Handle
          key={h.id ?? i}
          type={h.type}
          position={h.position}
          id={h.id}
          style={{
            width: 14,
            height: 14,
            background: h.type === 'source' ? '#6366f1' : '#10b981',
            border: '2.5px solid #ffffff',
            borderRadius: '50%',
            boxShadow: '0 0 0 1px rgba(0,0,0,0.08)',
            ...h.style,
          }}
        />
      ))}
    </div>
  );
};

// ── Shared style objects ────────────────────────────────────────────────────

const wrapperStyle = {
  background: '#ffffff',
  border: 'none',
  borderRadius: 12,
  boxShadow:
    '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  minWidth: 220,
  fontFamily: '"Inter",system-ui,"Segoe UI",sans-serif',
  fontSize: 13,
  position: 'relative',
};

const headerStyle = {
  borderRadius: '12px 12px 0 0',
  padding: '8px 12px',
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  borderBottom: '1px solid rgba(243,244,246,0.6)',
};

const iconStyle = { fontSize: 14 };

const labelStyle = {
  color: '#ffffff',
  fontWeight: 600,
  fontSize: 13,
  letterSpacing: '0.01em',
};

const bodyStyle = {
  padding: '10px 12px',
  display: 'flex',
  flexDirection: 'column',
  gap: 8,
};

// ── Exported helper styles for use inside node bodies ──────────────────────

export const fieldStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: 3,
};

export const fieldLabelStyle = {
  fontSize: 10,
  color: '#94a3b8',
  fontWeight: 600,
  textTransform: 'uppercase',
  letterSpacing: '0.06em',
};

export const inputStyle = {
  width: '100%',
  padding: '5px 8px',
  borderRadius: 6,
  border: '1px solid #e2e8f0',
  fontSize: 12,
  color: '#1e293b',
  outline: 'none',
  boxSizing: 'border-box',
  background: '#f8fafc',
};

export const selectStyle = {
  ...inputStyle,
  cursor: 'pointer',
};
