import { Copy, Play, RotateCcw } from 'lucide-react';
import { useMemo, useState } from 'react';

const defaultCode = `export default function App() {
  return (
    <div style={{ padding: 24, fontFamily: 'sans-serif' }}>
      <h1>Hello React</h1>
      <p>Edit the code and run your ideas.</p>
    </div>
  );
}`;

function CodePreview({ initialCode = defaultCode }) {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState('Click "Run Code" to see the output');

  const lineCount = useMemo(() => code.split('\n').length, [code]);

  const handleRun = () => {
    setOutput(code);
  };

  const handleReset = () => {
    setCode(initialCode);
    setOutput('Click "Run Code" to see the output');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch (error) {
      console.error('Copy failed:', error);
    }
  };

  return (
    <div className="playground-grid">
      <section className="editor-card glass-card">
        <div className="editor-card__header">
          <span className="editor-card__filename">App.jsx</span>

          <div className="editor-card__actions">
            <button onClick={handleReset} aria-label="Reset code" type="button">
              <RotateCcw size={18} />
            </button>
            <button onClick={handleCopy} aria-label="Copy code" type="button">
              <Copy size={18} />
            </button>
          </div>
        </div>

        <div className="editor-card__body">
          <div className="editor-lines">
            {Array.from({ length: lineCount }).map((_, index) => (
              <span key={index}>{index + 1}</span>
            ))}
          </div>

          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            spellCheck={false}
          />
        </div>

        <button className="run-button" onClick={handleRun} type="button">
          <Play size={18} />
          <span>Run Code</span>
        </button>
      </section>

      <section className="preview-card">
        <div className="preview-card__header">
          <span>Preview</span>

          <div className="preview-dots">
            <span />
            <span />
            <span />
          </div>
        </div>

        <div className="preview-card__body preview-card__body--placeholder">
          <p>{output}</p>
        </div>
      </section>
    </div>
  );
}

export default CodePreview;