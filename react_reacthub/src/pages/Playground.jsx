import { Download } from 'lucide-react';
import CodePreview from '../components/CodePreview';

function Playground() {
  return (
    <div>
      <div className="page-header">
        <h1>
          Playground <span className="page-title-accent">.</span>
        </h1>
        <span className="page-badge">v18.3.0</span>
      </div>

      <div className="playground-page-header">
        <div>
          <h2 className="playground-title">React Playground</h2>
          <p className="playground-subtitle">
            Experiment with React code in real-time
          </p>
        </div>

        <button className="playground-export-button" type="button">
          <Download size={18} />
          <span>Export</span>
        </button>
      </div>

      <CodePreview />

      <div className="quick-templates-wrap">
        <p className="quick-templates-title">Quick Templates</p>

        <div className="quick-templates">
          <button className="template-chip" type="button">
            useState Counter
          </button>
          <button className="template-chip" type="button">
            useEffect Fetch
          </button>
          <button className="template-chip" type="button">
            Custom Hook
          </button>
          <button className="template-chip" type="button">
            Context Provider
          </button>
        </div>
      </div>
    </div>
  );
}

export default Playground;