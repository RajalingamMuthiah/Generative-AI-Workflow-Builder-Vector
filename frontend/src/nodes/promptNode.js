// promptNode.js
// Compose a prompt template with an optional system context input.
// Inputs: context (left), Output: rendered prompt (right).

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode, fieldStyle, fieldLabelStyle } from './BaseNode';

export const PromptNode = ({ id, data }) => {
  const [template, setTemplate] = useState(
    data?.template || 'You are a helpful assistant.\n\n{{context}}'
  );
  const [role, setRole] = useState(data?.role || 'user');

  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-context` },
    { type: 'source', position: Position.Right, id: `${id}-prompt` },
  ];

  return (
    <BaseNode label="Prompt" headerColor="#ec4899" icon="💬" handles={handles}>
      <div style={fieldStyle}>
        <span style={fieldLabelStyle}>Role</span>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          style={selectStyle}
        >
          <option value="user">User</option>
          <option value="system">System</option>
          <option value="assistant">Assistant</option>
        </select>
      </div>
      <div style={fieldStyle}>
        <span style={fieldLabelStyle}>Template</span>
        <textarea
          value={template}
          onChange={(e) => setTemplate(e.target.value)}
          style={textareaStyle}
          placeholder="Enter prompt template…"
        />
      </div>
    </BaseNode>
  );
};

const textareaStyle = {
  width: '100%',
  minHeight: 80,
  padding: '6px 8px',
  borderRadius: 6,
  border: '1px solid #e2e8f0',
  fontSize: 12,
  color: '#1e293b',
  outline: 'none',
  resize: 'vertical',
  boxSizing: 'border-box',
  background: '#f8fafc',
  fontFamily: 'inherit',
  lineHeight: 1.5,
};

const selectStyle = {
  width: '100%',
  padding: '5px 8px',
  borderRadius: 6,
  border: '1px solid #e2e8f0',
  fontSize: 12,
  color: '#1e293b',
  outline: 'none',
  boxSizing: 'border-box',
  background: '#f8fafc',
  cursor: 'pointer',
};
