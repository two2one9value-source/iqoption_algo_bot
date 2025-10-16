import './App.css'
import { Controls } from './components/Controls';
import { Chart } from './components/Chart';
import { SignalLog } from './components/SignalLog';
import { usePollingKlines } from './hooks/usePollingKlines';

function App() {
  usePollingKlines(5000, 300);
  return (
    <div style={{ padding: 16, display: 'grid', gap: 12 }}>
      <h2 style={{ margin: 0 }}>Pocket Option Signal Generator (Web)</h2>
      <Controls />
      <Chart />
      <SignalLog />
    </div>
  )
}

export default App
