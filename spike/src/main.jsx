import { createRoot } from 'react-dom/client';
import FabricSpike from './FabricSpike.jsx';

function App() {
  return (
    <>
      <h2>DesignHub editor</h2>
      <button>Fabric.js</button>
      <hr />
      <FabricSpike />
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);