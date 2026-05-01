// textNode.js
// Auto-resizing textarea with {{ variable }} detection.
// A left-side Handle is dynamically rendered for every unique variable found.

import { useState, useEffect, useRef, useMemo } from 'react';
import { Position } from 'reactflow';
import { BaseNode, fieldStyle, fieldLabelStyle } from './BaseNode';

// Regex to find every {{ variableName }} token (allows internal spaces)
const VAR_REGEX = /{{\s*(\w+)\s*}}/g;

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [nodeWidth, setNodeWidth] = useState(220);

  const textareaRef = useRef(null);
  const ghostRef = useRef(null);

  // Extract unique variable names from the text
  const variables = useMemo(() => {
    const matches = [...currText.matchAll(VAR_REGEX)];
    return [...new Set(matches.map((m) => m[1]))];
  }, [currText]);

  // Auto-resize: height via scrollHeight, width via hidden ghost element
  useEffect(() => {
    const ta = textareaRef.current;
    const ghost = ghostRef.current;
    if (!ta || !ghost) return;

    // Height
    ta.style.height = 'auto';
    ta.style.height = `${ta.scrollHeight}px`;

    // Width — measured from the ghost <pre>
    const contentWidth = ghost.scrollWidth;
    setNodeWidth(Math.max(220, contentWidth + 48)); // 48 px for body padding + handles
  }, [currText]);

  // Build the handle list: one output on the right, one input per variable on the left
  const handles = useMemo(() => {
    const list = [
      { type: 'source', position: Position.Right, id: `${id}-output` },
    ];
    variables.forEach((v, i) => {
      list.push({
        type: 'target',
        position: Position.Left,
        id: `${id}-${v}`,
        style: { top: `${((i + 1) / (variables.length + 1)) * 100}%` },
      });
    });
    return list;
  }, [id, variables]);

  return (
    <BaseNode
      label="Text"
      headerColor="#f59e0b"
      icon="📝"
      handles={handles}
      style={{ minWidth: nodeWidth, width: nodeWidth, transition: 'width 0.2s ease, min-width 0.2s ease' }}
    >
      {/* Hidden ghost element used solely to measure content width */}
      <pre ref={ghostRef} aria-hidden style={ghostStyle}>
        {currText || ' '}
      </pre>

      <div style={fieldStyle}>
        <span style={fieldLabelStyle}>Content</span>
        <textarea
          ref={textareaRef}
          value={currText}
          onChange={(e) => setCurrText(e.target.value)}
          style={textareaStyle}
        />
      </div>

      {/* Variable badges */}
      {variables.length > 0 && (
        <div style={badgeRowStyle}>
          {variables.map((v) => (
            <span key={v} style={badgeStyle}>
              {'{{'}{v}{'}}'}
            </span>
          ))}
        </div>
      )}
    </BaseNode>
  );
};

// ── Styles ──────────────────────────────────────────────────────────────────

const textareaStyle = {
  width: '100%',
  minWidth: 160,
  padding: '4px 0',
  borderRadius: 0,
  border: 'none',
  borderBottom: '1px solid #f1f5f9',
  fontSize: 12,
  color: '#1e293b',
  outline: 'none',
  resize: 'none',
  overflow: 'hidden',
  boxSizing: 'border-box',
  background: 'transparent',
  fontFamily: 'inherit',
  lineHeight: 1.5,
  transition: 'height 0.2s ease',
};

const ghostStyle = {
  position: 'absolute',
  visibility: 'hidden',
  pointerEvents: 'none',
  whiteSpace: 'pre-wrap',
  wordBreak: 'break-word',
  fontSize: 12,
  fontFamily: '"Inter","Segoe UI",sans-serif',
  lineHeight: 1.5,
  padding: '6px 8px',
  top: 0,
  left: 0,
  maxWidth: 600,
  minWidth: 160,
  margin: 0,
};

const badgeRowStyle = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: 4,
  marginTop: 2,
};

const badgeStyle = {
  fontSize: 10,
  background: '#ede9fe',
  color: '#7c3aed',
  borderRadius: 4,
  padding: '2px 6px',
  fontWeight: 500,
};
