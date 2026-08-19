import { useState } from 'react';
import './App.css';

function App() {
  const [rows, setRows] = useState(3);
  const [cols, setCols] = useState(3);
  const [matrix, setMatrix] = useState([
    [12, -51, 4],
    [6, 167, -68],
    [-4, 24, -41]
  ]);
  const [results, setResults] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [useHack, setUseHack] = useState(false);

  const updateCell = (r, c, value) => {
    const newMatrix = [...matrix];
    newMatrix[r][c] = value;
    setMatrix(newMatrix);
  };

  const adjustSize = (rDelta, cDelta) => {
    const newRows = Math.max(1, rows + rDelta);
    const newCols = Math.max(1, cols + cDelta);
    const newMatrix = Array(newRows).fill(0).map((_, i) => 
      Array(newCols).fill(0).map((_, j) => (i < rows && j < cols) ? (matrix[i][j] || 0) : 0)
    );
    setRows(newRows);
    setCols(newCols);
    setMatrix(newMatrix);
  };

  const clearMatrix = () => setMatrix(Array(rows).fill(0).map(() => Array(cols).fill(0)));

  const handleProcess = async () => {
    try {
      setError('');
      setLoading(true);
      setResults(null);
      
      const numMatrix = matrix.map((row, i) => row.map((val, j) => {
        if (val === '' || val === '-') return 0;
        const num = Number(val);
        if (isNaN(num)) throw new Error(`El valor '${val}' en la Fila ${i+1}, Columna ${j+1} no es válido.`);
        return num;
      }));

      const endpoint = useHack ? '/api/factorize-padded' : '/api/factorize';
      const goRes = await fetch(`http://localhost:3001${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ matrix: numMatrix })
      });
      const goData = await goRes.json();
      if (!goRes.ok) throw new Error(`API Go: ${goData.error}`);

      const nodeRes = await fetch('http://localhost:3002/api/statistics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(goData)
      });
      const nodeData = await nodeRes.json();
      if (!nodeRes.ok) throw new Error(`API Node: ${nodeData.error}`);

      setResults({ factorization: goData, stats: nodeData });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const renderMatrix = (mat, isReadOnly = false) => {
    return (
      <div className="matrix-wrapper">
        <div className="matrix-bracket left-bracket"></div>
        <div className="matrix-grid" style={{ gridTemplateColumns: `repeat(${mat[0].length}, 1fr)` }}>
          {mat.map((row, i) => 
            row.map((val, j) => (
              isReadOnly ? (
                <div key={`${i}-${j}`} className="matrix-cell readonly-cell">
                  {Number(val).toFixed(4)}
                </div>
              ) : (
                <input 
                  key={`${i}-${j}`}
                  className="matrix-cell"
                  type="text"
                  value={val}
                  onChange={(e) => updateCell(i, j, e.target.value)}
                />
              )
            ))
          )}
        </div>
        <div className="matrix-bracket right-bracket"></div>
      </div>
    );
  };

  return (
    <div className="app-layout">
      {/* PANEL IZQUIERDO: INPUT */}
      <div className="panel input-panel">
        <div>
          <h1 className="title">Reto Técnico TI</h1>
          <p className="subtitle">Matriz A:</p>
        </div>
        
        {renderMatrix(matrix)}

        <div className="controls">
          <div className="control-group">
            <button title="Quitar Fila" onClick={() => adjustSize(-1, 0)}>-</button>
            <span>Filas</span>
            <button title="Agregar Fila" onClick={() => adjustSize(1, 0)}>+</button>
          </div>
          
          <button className="clear-btn" onClick={clearMatrix} title="Limpiar matriz">🧹</button>
          
          <div className="control-group">
            <button title="Quitar Columna" onClick={() => adjustSize(0, -1)}>-</button>
            <span>Cols</span>
            <button title="Agregar Columna" onClick={() => adjustSize(0, 1)}>+</button>
          </div>
        </div>

        <div style={{display: 'flex', gap: '15px', flexDirection: 'column', width: '100%', maxWidth: '350px'}}>
          <button className="process-btn" onClick={handleProcess} disabled={loading}>
            {loading ? 'Calculando...' : 'Procesar Factorización'}
          </button>
          
          <label style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', cursor: 'pointer', color: '#a0b0c0', fontSize: '0.95rem'}}>
            <input type="checkbox" style={{width: '18px', height: '18px', cursor: 'pointer'}} checked={useHack} onChange={(e) => setUseHack(e.target.checked)} />
            Forzar Relleno con Ceros (Hack)
          </label>
        </div>

        {error && <div className="error-box">{error}</div>}
      </div>

      {/* PANEL DERECHO: RESULTADOS */}
      <div className="panel results-panel">
        {!results && !loading && (
          <div className="empty-state">Esperando matriz...</div>
        )}
        
        {loading && <div className="loading-state">Ejecutando Microservicios...</div>}

        {results && (
          <div className="results-content">
            <h2 style={{color: '#4a90e2', textAlign: 'center', borderBottom: '1px solid #333', paddingBottom: '15px', fontSize: '1.5rem'}}>
               Resultado Automático: {results.factorization.type}
            </h2>

            {/* Matriz L */}
            {results.factorization.type === 'LQ' && (
              <div className="result-section">
                <div className="math-row">
                  <h2 className="math-title">L =</h2>
                  {renderMatrix(results.factorization.l_matrix, true)}
                </div>
                <div className="stats-box">
                  <p><strong>Máx:</strong> {results.stats.l_stats.max.toFixed(4)}</p>
                  <p><strong>Mín:</strong> {results.stats.l_stats.min.toFixed(4)}</p>
                  <p><strong>Prom:</strong> {results.stats.l_stats.average.toFixed(4)}</p>
                  <p><strong>Suma:</strong> {results.stats.l_stats.sum.toFixed(4)}</p>
                  <p><strong>Diagonal:</strong> {results.stats.l_stats.isDiagonal ? '✅ Sí' : '❌ No'}</p>
                </div>
              </div>
            )}

            {/* Matriz Q */}
            <div className="result-section">
              <div className="math-row">
                <h2 className="math-title">Q =</h2>
                {renderMatrix(results.factorization.q_matrix, true)}
              </div>
              <div className="stats-box">
                <p><strong>Máx:</strong> {results.stats.q_stats.max.toFixed(4)}</p>
                <p><strong>Mín:</strong> {results.stats.q_stats.min.toFixed(4)}</p>
                <p><strong>Promedio:</strong> {results.stats.q_stats.average.toFixed(4)}</p>
                <p><strong>Suma:</strong> {results.stats.q_stats.sum.toFixed(4)}</p>
                <p><strong>Diagonal:</strong> {results.stats.q_stats.isDiagonal ? '✅ Sí' : '❌ No'}</p>
              </div>
            </div>

            {/* Matriz R */}
            {results.factorization.type !== 'LQ' && (
              <div className="result-section">
                <div className="math-row">
                  <h2 className="math-title">R =</h2>
                  {renderMatrix(results.factorization.r_matrix, true)}
                </div>
                <div className="stats-box">
                  <p><strong>Máx:</strong> {results.stats.r_stats.max.toFixed(4)}</p>
                  <p><strong>Mín:</strong> {results.stats.r_stats.min.toFixed(4)}</p>
                  <p><strong>Prom:</strong> {results.stats.r_stats.average.toFixed(4)}</p>
                  <p><strong>Suma:</strong> {results.stats.r_stats.sum.toFixed(4)}</p>
                  <p><strong>Diagonal:</strong> {results.stats.r_stats.isDiagonal ? '✅ Sí' : '❌ No'}</p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
