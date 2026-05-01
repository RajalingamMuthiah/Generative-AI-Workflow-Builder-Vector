// inputNode.js

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode, fieldStyle, fieldLabelStyle, inputStyle, selectStyle } from './BaseNode';

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.inputName || id.replace('customInput-', 'input_')
  );
  const [inputType, setInputType] = useState(data?.inputType || 'Text');

  const handles = [
    { type: 'source', position: Position.Right, id: `${id}-value` },
  ];

  return (
    <BaseNode label="Input" headerColor="#6366f1" icon="📥" handles={handles}>
      <div style={fieldStyle}>
        <span style={fieldLabelStyle}>Name</span>
        <input
          type="text"
          value={currName}
          onChange={(e) => setCurrName(e.target.value)}
          style={inputStyle}
        />
      </div>
      <div style={fieldStyle}>
        <span style={fieldLabelStyle}>Type</span>
        <select
          value={inputType}
          onChange={(e) => setInputType(e.target.value)}
          style={selectStyle}
        >
          <option value="Text">Text</option>
          <option value="File">File</option>
        </select>
      </div>
    </BaseNode>
  );
}
