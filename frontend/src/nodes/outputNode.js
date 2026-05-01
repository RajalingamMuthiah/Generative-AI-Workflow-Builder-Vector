// outputNode.js

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode, fieldStyle, fieldLabelStyle, inputStyle, selectStyle } from './BaseNode';

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.outputName || id.replace('customOutput-', 'output_')
  );
  const [outputType, setOutputType] = useState(data?.outputType || 'Text');

  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-value` },
  ];

  return (
    <BaseNode label="Output" headerColor="#10b981" icon="📤" handles={handles}>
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
          value={outputType}
          onChange={(e) => setOutputType(e.target.value)}
          style={selectStyle}
        >
          <option value="Text">Text</option>
          <option value="Image">Image</option>
        </select>
      </div>
    </BaseNode>
  );
}
