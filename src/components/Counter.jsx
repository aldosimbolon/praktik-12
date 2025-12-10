import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, reset, incrementByAmount } from '../features/counterSlice';

const Counter = () => {
  const value = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  const [amount, setAmount] = useState(0);

  return (
    <>
      {/* Container utama dibuat responsif dengan maxWidth dan margin auto */}
      <div style={{ 
        border: '1px solid #ddd', 
        padding: 10, 
        width: '100%', 
        maxWidth: '320px', 
        margin: '0 auto', 
        boxSizing: 'border-box' 
      }}>
        <h3 style={{ textAlign: 'center' }}>Counter: {value}</h3>
        
        {/* Tombol Navigasi */}
        <div style={{ 
          marginBottom: 8, 
          display: 'flex', 
          justifyContent: 'center', 
          gap: '8px', 
          flexWrap: 'wrap' 
        }}>
          <button onClick={() => dispatch(increment())}>Increment</button>
          <button onClick={() => dispatch(decrement())}>Decrement</button>
          <button onClick={() => dispatch(reset())}>Reset</button>
        </div>

        {/* Input dan Add Amount */}
        <div style={{ 
          marginBottom: 8, 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '8px' 
        }}>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            style={{ padding: '5px' }}
          />
          <button onClick={() => dispatch(incrementByAmount(amount))}>
            Add Amount
          </button>
        </div>

        <small style={{ display: 'block', textAlign: 'center', color: '#666' }}>
          Note: You can add a specific amount to the counter using the input above.
        </small>
      </div>
    </>
  );
};

export default Counter;