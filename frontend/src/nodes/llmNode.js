// llmNode.js

import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const LLMNode = ({ id, data }) => {
  const handles = [
    {
      type: 'target',
      position: Position.Left,
      id: `${id}-system`,
      style: { top: '33%' },
    },
    {
      type: 'target',
      position: Position.Left,
      id: `${id}-prompt`,
      style: { top: '66%' },
    },
    {
      type: 'source',
      position: Position.Right,
      id: `${id}-response`,
    },
  ];

  return (
    <BaseNode label="LLM" headerColor="#8b5cf6" icon="🤖" handles={handles}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <div style={rowStyle}>
          <span style={dotStyle('#10b981')} />
          <span style={hintStyle}>system</span>
        </div>
        <div style={rowStyle}>
          <span style={dotStyle('#10b981')} />
          <span style={hintStyle}>prompt</span>
        </div>
        <div style={{ ...rowStyle, justifyContent: 'flex-end' }}>
          <span style={hintStyle}>response</span>
          <span style={dotStyle('#6366f1')} />
        </div>
      </div>
    </BaseNode>
  );
};

const rowStyle = { display: 'flex', alignItems: 'center', gap: 6 };
const hintStyle = { fontSize: 11, color: '#94a3b8' };
const dotStyle = (color) => ({
  display: 'inline-block',
  width: 7,
  height: 7,
  borderRadius: '50%',
  background: color,
  flexShrink: 0,
});
