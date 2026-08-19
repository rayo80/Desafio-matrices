import { useState } from 'react'

function App() {
  const [matrixInput, setMatrixInput] = useState('[\n  [12, -51, 4],\n  [6, 167, -68],\n  [-4, 24, -41]\n]')
  const [results, setResults] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleProcess = async () => {
    try {
      setError('')
      setLoading(true)
      setResults(null)
      
      // 1. Parsear el JSON del textarea
      const parsedMatrix = JSON.parse(matrixInput)

      // 2. Llamar al API de Go (Puerto 3001) para la Factorización QR
      const goRes = await fetch('http://localhost:3001/api/factorize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ matrix: parsedMatrix })
      })
      
      const goData = await goRes.json()
      if (!goRes.ok) throw new Error(`Error en API Go: ${goData.error}`)

      // 3. Llamar al API de Node (Puerto 3002) enviando el resultado de Go
      const nodeRes = await fetch('http://localhost:3002/api/statistics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(goData)
      })
      
      const nodeData = await nodeRes.json()
      if (!nodeRes.ok) throw new Error(`Error en API Node: ${nodeData.error}`)

      // 4. Guardar resultados para mostrar en UI
      setResults({
        original: parsedMatrix,
        factorization: goData,
        stats: nodeData
      })
    } catch (err) {
        if (err instanceof SyntaxError) {
            setError("JSON inválido. Revisa que los corchetes y las comas estén bien escritos.")
        } else {
            setError(err.message)
        }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif', maxWidth: '1000px', margin: '0 auto' }}>
      <h1>Reto Técnico - Orquestador Interseguro</h1>
      <p>Frontend desarrollado en React consumiendo de forma independiente el API de Go y Node.js</p>
      
      <div style={{ marginBottom: '1rem' }}>
        <h3>Ingresa tu matriz rectangular o cuadrada (Formato JSON)</h3>
        <textarea 
          rows={8} 
          style={{ width: '100%', fontFamily: 'monospace', padding: '1rem', borderRadius: '8px' }}
          value={matrixInput}
          onChange={(e) => setMatrixInput(e.target.value)}
        />
      </div>
      
      <button 
        onClick={handleProcess} 
        disabled={loading} 
        style={{ padding: '0.8rem 1.5rem', cursor: 'pointer', backgroundColor: '#0055ff', color: 'white', border: 'none', borderRadius: '5px', fontSize: '16px' }}
      >
        {loading ? 'Procesando en Microservicios...' : 'Ejecutar APIs Encadenadas'}
      </button>

      {error && <p style={{ color: 'red', marginTop: '1rem', padding: '1rem', backgroundColor: '#ffe6e6' }}><b>Error:</b> {error}</p>}

      {results && (
        <div style={{ marginTop: '2rem', padding: '1.5rem', border: '1px solid #ddd', borderRadius: '8px' }}>
          <h2>Resultados de la Ejecución</h2>
          <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
            
            <div style={{ flex: 1, minWidth: '300px' }}>
              <h3>Matriz Q (Ortogonal)</h3>
              <pre style={{ backgroundColor: '#f4f4f4', padding: '1rem' }}>
                {JSON.stringify(results.factorization.q_matrix, null, 2)}
              </pre>
              <h4>📊 Estadísticas de Q (Desde Node.js):</h4>
              <ul style={{ lineHeight: '1.8' }}>
                <li><b>Máximo:</b> {results.stats.q_stats.max}</li>
                <li><b>Mínimo:</b> {results.stats.q_stats.min}</li>
                <li><b>Promedio:</b> {results.stats.q_stats.average.toFixed(4)}</li>
                <li><b>Suma:</b> {results.stats.q_stats.sum.toFixed(4)}</li>
                <li><b>¿Es Diagonal?:</b> {results.stats.q_stats.isDiagonal ? '✅ Sí' : '❌ No'}</li>
              </ul>
            </div>

            <div style={{ flex: 1, minWidth: '300px' }}>
              <h3>Matriz R (Triangular Superior)</h3>
              <pre style={{ backgroundColor: '#f4f4f4', padding: '1rem' }}>
                {JSON.stringify(results.factorization.r_matrix, null, 2)}
              </pre>
              <h4>📊 Estadísticas de R (Desde Node.js):</h4>
              <ul style={{ lineHeight: '1.8' }}>
                <li><b>Máximo:</b> {results.stats.r_stats.max}</li>
                <li><b>Mínimo:</b> {results.stats.r_stats.min}</li>
                <li><b>Promedio:</b> {results.stats.r_stats.average.toFixed(4)}</li>
                <li><b>Suma:</b> {results.stats.r_stats.sum.toFixed(4)}</li>
                <li><b>¿Es Diagonal?:</b> {results.stats.r_stats.isDiagonal ? '✅ Sí' : '❌ No'}</li>
              </ul>
            </div>

          </div>
        </div>
      )}
    </div>
  )
}

export default App
