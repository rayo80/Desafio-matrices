import { useState } from 'react';
import { useFactorization } from './hooks/useFactorization';
import { MatrixGrid } from './components/MatrixGrid';
import { StatsBox } from './components/StatsBox';

function App() {
  const [rows, setRows] = useState(3);
  const [cols, setCols] = useState(3);
  const [matrix, setMatrix] = useState([
    [12, -51, 4],
    [6, 167, -68],
    [-4, 24, -41]
  ]);
  const [useHack, setUseHack] = useState(false);

  const { results, error, loading, processMatrix } = useFactorization(matrix, useHack);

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

  return (
    <div className="flex flex-col md:flex-row h-screen w-screen overflow-hidden bg-dark text-white font-sans">
      
      {/* PANEL IZQUIERDO: INPUT */}
      <div className="w-full md:w-[450px] lg:w-[520px] p-6 md:p-10 border-b md:border-b-0 md:border-r border-slate-800 flex flex-col items-center bg-dark overflow-y-auto flex-shrink-0">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-light mb-2">Reto Técnico TI</h1>
          <p className="text-slate-400">Matriz A:</p>
        </div>
        
        <MatrixGrid matrix={matrix} onCellChange={updateCell} />

        <div className="flex items-center justify-center gap-4 my-8">
          <div className="flex items-center gap-2 bg-[#1a2025] px-3 py-1 rounded-lg border border-slate-700">
            <button className="w-8 h-8 rounded hover:bg-slate-700 transition flex items-center justify-center text-lg" onClick={() => adjustSize(-1, 0)}>-</button>
            <span className="text-sm text-slate-400">Filas</span>
            <button className="w-8 h-8 rounded hover:bg-slate-700 transition flex items-center justify-center text-lg" onClick={() => adjustSize(1, 0)}>+</button>
          </div>
          
          <button className="bg-[#1a2025] px-4 py-2 rounded-lg border border-slate-700 hover:bg-slate-700 transition text-lg" onClick={clearMatrix} title="Limpiar matriz">🧹</button>
          
          <div className="flex items-center gap-2 bg-[#1a2025] px-3 py-1 rounded-lg border border-slate-700">
            <button className="w-8 h-8 rounded hover:bg-slate-700 transition flex items-center justify-center text-lg" onClick={() => adjustSize(0, -1)}>-</button>
            <span className="text-sm text-slate-400">Cols</span>
            <button className="w-8 h-8 rounded hover:bg-slate-700 transition flex items-center justify-center text-lg" onClick={() => adjustSize(0, 1)}>+</button>
          </div>
        </div>

        <div className="flex flex-col gap-4 mt-auto w-full">
          <button 
            className="bg-accent hover:bg-accent-hover text-white font-bold py-4 px-6 rounded-lg transition-colors disabled:bg-slate-700 disabled:cursor-not-allowed shadow-lg"
            onClick={processMatrix} 
            disabled={loading}
          >
            {loading ? 'Calculando...' : 'Procesar Factorización'}
          </button>
          
          <label className="flex items-center justify-center gap-2 cursor-pointer text-slate-400 text-sm hover:text-white transition mt-2">
            <input type="checkbox" className="w-4 h-4 rounded border-slate-600 accent-accent" checked={useHack} onChange={(e) => setUseHack(e.target.checked)} />
            Forzar Relleno con Ceros (Hack)
          </label>
        </div>

        {error && (
          <div className="mt-6 w-full bg-red-900/20 border border-red-500 text-red-500 p-4 rounded-lg text-center text-sm">
            {error}
          </div>
        )}
      </div>

      {/* PANEL DERECHO: RESULTADOS (Toma el resto del espacio flexible) */}
      <div className="flex-1 bg-panel p-6 md:p-10 overflow-y-auto">
        {!results && !loading && (
          <div className="h-full flex items-center justify-center text-slate-500 text-xl font-light">
            Esperando matriz...
          </div>
        )}
        
        {loading && (
          <div className="h-full flex items-center justify-center text-accent text-xl animate-pulse">
            Ejecutando Microservicios...
          </div>
        )}

        {results && (
          <div className="flex flex-col gap-12 max-w-6xl mx-auto">
            <h2 className="text-accent text-center text-3xl font-light pb-6 border-b border-slate-800">
              Resultado Automático: <span className="font-bold">{results.factorization.type}</span>
            </h2>

            {results.factorization.type === 'LQ' && (
              <div className="flex flex-col">
                <div className="flex items-center gap-8 mb-4 overflow-x-auto pb-4">
                  <h2 className="text-5xl italic font-serif text-slate-400">L =</h2>
                  <MatrixGrid matrix={results.factorization.l_matrix} isReadOnly />
                </div>
                <StatsBox stats={results.stats.l_stats} />
              </div>
            )}

            <div className="flex flex-col">
              <div className="flex items-center gap-8 mb-4 overflow-x-auto pb-4">
                <h2 className="text-5xl italic font-serif text-slate-400">Q =</h2>
                <MatrixGrid matrix={results.factorization.q_matrix} isReadOnly />
              </div>
              <StatsBox stats={results.stats.q_stats} />
            </div>

            {results.factorization.type !== 'LQ' && (
              <div className="flex flex-col">
                <div className="flex items-center gap-8 mb-4 overflow-x-auto pb-4">
                  <h2 className="text-5xl italic font-serif text-slate-400">R =</h2>
                  <MatrixGrid matrix={results.factorization.r_matrix} isReadOnly />
                </div>
                <StatsBox stats={results.stats.r_stats} />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
