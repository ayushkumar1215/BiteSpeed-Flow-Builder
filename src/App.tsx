import React from 'react';
import { ReactFlowProvider } from '@xyflow/react';
import { FlowBuilder } from './components/FlowBuilder';
import './App.css';

function App() {
  return (
    <div className="App">
      <ReactFlowProvider>
        <FlowBuilder />
      </ReactFlowProvider>
    </div>
  );
}

export default App;
