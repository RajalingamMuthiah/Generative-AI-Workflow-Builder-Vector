// noteNode.js
// A sticky-note style node for annotating the pipeline with comments.
// No data handles — purely informational.

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const NoteNode = ({ id, data }) => {
  const [text, setText] = useState(data?.note || 'Add a note…');

  return (
    <BaseNode label="Note" headerColor="#64748b" icon="📌" handles={[]}>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={textareaStyle}
        placeholder="Add a note…"
      />
    </BaseNode>
  );
};

const textareaStyle = {
  width: '100%',
  minHeight: 72,
  padding: '6px 8px',
  borderRadius: 6,
  border: '1px solid #e2e8f0',
  fontSize: 12,
  color: '#334155',
  outline: 'none',
  resize: 'vertical',
  boxSizing: 'border-box',
  background: '#fef9c3',
  fontFamily: 'inherit',
  lineHeight: 1.5,
};
