import { useState } from 'react';

export const useFactorization = (matrix, useHack) => {
  const [results, setResults] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const processMatrix = async () => {
    try {
      setError('');
      setLoading(true);
      setResults(null);
      
      const numMatrix = matrix.map((row, i) => row.map((val, j) => {
        if (val === '' || val === '-') return 0;
        const num = Number(val);
        if (isNaN(num)) throw new Error(`El valor '${val}' en Fila ${i+1}, Columna ${j+1} no es numérico.`);
        return num;
      }));

      const GO_API_URL = import.meta.env.VITE_GO_API_URL || 'http://localhost:3001';
      const NODE_API_URL = import.meta.env.VITE_NODE_API_URL || 'http://localhost:3002';

      const endpoint = useHack ? '/api/factorize-padded' : '/api/factorize';
      const goRes = await fetch(`${GO_API_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ matrix: numMatrix })
      });
      const goData = await goRes.json();
      if (!goRes.ok) throw new Error(`API Go: ${goData.error}`);

      const nodeRes = await fetch(`${NODE_API_URL}/api/statistics`, {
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

  return { results, error, loading, processMatrix, setResults };
};
