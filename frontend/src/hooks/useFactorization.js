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

  return { results, error, loading, processMatrix, setResults };
};
