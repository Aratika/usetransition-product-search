import React, { useState, useTransition } from 'react';

export default function SimpleCounter() {
  const [input, setInput] = useState('');
  const [list, setList] = useState([]);
  const [isPending, startTransition] = useTransition();

  const handleChange = (e) => {
    // URGENT: Update input immediately
    setInput(e.target.value);
    
    // NON-URGENT: Generate heavy list (wrapped in transition)
    startTransition(() => {
      const newList = [];
      for (let i = 0; i < 20000; i++) {
        newList.push(e.target.value);
      }
      setList(newList);
    });
  };

  return (
    <div style={{ padding: '40px', fontFamily: 'Arial' }}>
      <h1>useTransition Demo</h1>
      
      <input
        type="text"
        value={input}
        onChange={handleChange}
        placeholder="Type here..."
        style={{ 
          padding: '12px', 
          fontSize: '16px', 
          width: '300px',
          border: '2px solid #333'
        }}
      />
      
      {isPending && <p style={{ color: 'orange' }}>⏳ Loading...</p>}
      
      <p>Items generated: {list.length}</p>
      
      <div style={{ 
        marginTop: '20px', 
        maxHeight: '200px', 
        overflow: 'auto',
        border: '1px solid #ddd',
        padding: '10px'
      }}>
        {list.slice(0, 100).map((item, i) => (
          <div key={i}>{item}</div>
        ))}
      </div>
    </div>
  );
}