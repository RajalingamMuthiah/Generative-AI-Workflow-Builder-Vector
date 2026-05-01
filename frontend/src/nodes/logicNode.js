// logicNode.js
// Conditional branching node.
// Input: value to evaluate (left).
// Outputs: true branch and false branch (right, top and bottom).

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode, fieldStyle, fieldLabelStyle, inputStyle, selectStyle } from './BaseNode';

export const LogicNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || '');
  const [operator, setOperator] = useState(data?.operator || 'equals');

  const handles = [
    // Input
    { type: 'target', position: Position.Left, id: `${id}-input`, style: { top: '50%' } },
    // True output (top-right)
    { type: 'source', position: Position.Right, id: `${id}-true`, style: { top: '33%' } },
    // False output (bottom-right)
    { type: 'source', position: Position.Right, id: `${id}-false`, style: { top: '66%' } },
  ];

  return (
    <BaseNode label="Logic" headerColor="#ef4444" icon="⚡" handles={handles}>
      <div style={fieldStyle}>
        <span style={fieldLabelStyle}>Operator</span>
        <select
          value={operator}
          onChange={(e) => setOperator(e.target.value)}
          style={selectStyle}
        >
          <option value="equals">equals</option>
          <option value="not_equals">not equals</option>
          <option value="contains">contains</option>
          <option value="greater_than">greater than</option>
          <option value="less_than">less than</option>
          <option value="is_empty">is empty</option>
        </select>
      </div>
      <div style={fieldStyle}>
        <span style={fieldLabelStyle}>Value</span>
        <input
          type="text"
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
          placeholder="Compare value…"
          style={inputStyle}
        />
      </div>
      <div style={branchLabelStyle}>
        <span style={{ color: '#22c55e', fontSize: 10, fontWeight: 600 }}>TRUE →</span>
        <span style={{ color: '#ef4444', fontSize: 10, fontWeight: 600 }}>FALSE →</span>
      </div>
    </BaseNode>
  );
};

const branchLabelStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  paddingTop: 4,
};
