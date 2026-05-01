// fileNode.js
// Represents a file input source in the pipeline.
// Output: file reference passed to downstream nodes.

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode, fieldStyle, fieldLabelStyle, selectStyle } from './BaseNode';

export const FileNode = ({ id, data }) => {
  const [fileName, setFileName] = useState(data?.fileName || '');
  const [fileType, setFileType] = useState(data?.fileType || 'PDF');

  const handles = [
    { type: 'source', position: Position.Right, id: `${id}-file` },
  ];

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  return (
    <BaseNode label="File" headerColor="#0ea5e9" icon="📁" handles={handles}>
      <div style={fieldStyle}>
        <span style={fieldLabelStyle}>File Type</span>
        <select
          value={fileType}
          onChange={(e) => setFileType(e.target.value)}
          style={selectStyle}
        >
          <option value="PDF">PDF</option>
          <option value="CSV">CSV</option>
          <option value="TXT">TXT</option>
          <option value="JSON">JSON</option>
          <option value="Image">Image</option>
        </select>
      </div>
      <div style={fieldStyle}>
        <span style={fieldLabelStyle}>Selected File</span>
        <label style={uploadLabelStyle}>
          <input
            type="file"
            onChange={handleFileChange}
            style={{ display: 'none' }}
          />
          <span style={uploadButtonStyle}>Choose file</span>
          <span style={fileNameStyle}>{fileName || 'No file chosen'}</span>
        </label>
      </div>
    </BaseNode>
  );
};

const uploadLabelStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  cursor: 'pointer',
};

const uploadButtonStyle = {
  padding: '4px 10px',
  borderRadius: 6,
  border: '1px solid #0ea5e9',
  color: '#0ea5e9',
  fontSize: 11,
  fontWeight: 600,
  background: '#f0f9ff',
  cursor: 'pointer',
  whiteSpace: 'nowrap',
};

const fileNameStyle = {
  fontSize: 11,
  color: '#64748b',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  maxWidth: 130,
};
