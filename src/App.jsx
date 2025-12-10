import React from "react";
import Counter from "./components/Counter.jsx";

const App = () => {
  return (
    <div style={{ padding: 20, textAlign: 'center' }}>
      <h2>Redux Toolkit Counter Example</h2>
      <Counter />
    </div>
  );
};

export default App;