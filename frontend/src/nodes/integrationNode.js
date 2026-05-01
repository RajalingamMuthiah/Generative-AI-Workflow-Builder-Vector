// integrationNode.js
// Represents an external API / service integration in the pipeline.
// Input: request payload (left). Output: response data (right).

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode, fieldStyle, fieldLabelStyle, inputStyle, selectStyle } from './BaseNode';

export const IntegrationNode = ({ id, data }) => {
  const [service, setService] = useState(data?.service || 'REST API');
  const [endpoint, setEndpoint] = useState(data?.endpoint || '');
  const [method, setMethod] = useState(data?.method || 'GET');

  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-request` },
    { type: 'source', position: Position.Right, id: `${id}-response` },
  ];

  return (
    <BaseNode label="Integration" headerColor="#14b8a6" icon="🔗" handles={handles}>
      <div style={fieldStyle}>
        <span style={fieldLabelStyle}>Service</span>
        <select
          value={service}
          onChange={(e) => setService(e.target.value)}
          style={selectStyle}
        >
          <option value="REST API">REST API</option>
          <option value="GraphQL">GraphQL</option>
          <option value="WebSocket">WebSocket</option>
          <option value="Database">Database</option>
          <option value="Webhook">Webhook</option>
        </select>
      </div>
      <div style={methodRowStyle}>
        <div style={{ ...fieldStyle, flex: '0 0 70px' }}>
          <span style={fieldLabelStyle}>Method</span>
          <select
            value={method}
            onChange={(e) => setMethod(e.target.value)}
            style={selectStyle}
          >
            <option value="GET">GET</option>
            <option value="POST">POST</option>
            <option value="PUT">PUT</option>
            <option value="PATCH">PATCH</option>
            <option value="DELETE">DELETE</option>
          </select>
        </div>
        <div style={{ ...fieldStyle, flex: 1 }}>
          <span style={fieldLabelStyle}>Endpoint</span>
          <input
            type="text"
            value={endpoint}
            onChange={(e) => setEndpoint(e.target.value)}
            placeholder="/api/v1/…"
            style={inputStyle}
          />
        </div>
      </div>
    </BaseNode>
  );
};

const methodRowStyle = {
  display: 'flex',
  gap: 8,
  alignItems: 'flex-end',
};
