import React, { useState } from 'react';

export const Input = () => {
  const [text, setText] = useState('');

  return (
    <div>
      <input
        type="text"
        placeholder="Digite algo"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <p data-testid="output">{text}</p>
    </div>
  );
};
