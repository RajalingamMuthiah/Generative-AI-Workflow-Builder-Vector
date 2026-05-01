// submit.js
// Reads the current graph from the Zustand store and posts it to the
// FastAPI backend.  Displays a clean summary alert on success.

import { useStore } from './store';
import { shallow } from 'zustand/shallow';

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
});

const BACKEND_URL = 'http://localhost:8000/pipelines/parse';

export const SubmitButton = () => {
  const { nodes, edges } = useStore(selector, shallow);

  const handleSubmit = async () => {
    try {
      const response = await fetch(BACKEND_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),
      });

      if (!response.ok) {
        throw new Error(`Server responded with status ${response.status}`);
      }

      const data = await response.json();
      alert(
        `Pipeline Analysis\n` +
        `─────────────────────\n` +
        `Nodes  : ${data.num_nodes}\n` +
        `Edges  : ${data.num_edges}\n` +
        `Is DAG : ${data.is_dag ? 'Yes ✓' : 'No ✗'}`
      );
    } catch (err) {
      alert(`Failed to submit pipeline:\n${err.message}`);
    }
  };

  return (
    <div style={containerStyle}>
      <button type="button" onClick={handleSubmit} style={buttonStyle}>
        Submit Pipeline
      </button>
    </div>
  );
};

const containerStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '12px 0',
};

const buttonStyle = {
  background: '#6366f1',
  color: '#ffffff',
  border: 'none',
  borderRadius: 8,
  padding: '10px 28px',
  fontSize: 14,
  fontWeight: 600,
  cursor: 'pointer',
  fontFamily: '"Inter","Segoe UI",sans-serif',
  letterSpacing: '0.01em',
  boxShadow: '0 2px 6px rgba(99,102,241,0.35)',
};

