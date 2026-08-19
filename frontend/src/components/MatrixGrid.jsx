import React from 'react';

export const MatrixGrid = ({ matrix, isReadOnly, onCellChange }) => {
  const cols = matrix[0].length;

  return (
    <div className="w-full max-w-full overflow-x-auto pb-4">
      {/* min-w-max garantiza que el contenedor crezca infinitamente sin aplastar a sus hijos */}
      <div className="flex items-center justify-center min-w-max mx-auto px-2">
        {/* Paréntesis Izquierdo */}
        <div className="w-4 border-2 border-r-0 border-slate-400 rounded-l-[15px] mr-3 self-stretch flex-shrink-0"></div>
        
        {/* Cuadrícula de Números */}
        <div 
          className="grid gap-2" 
          style={{ gridTemplateColumns: `repeat(${cols}, minmax(65px, auto))` }}
        >
          {matrix.map((row, i) => 
            row.map((val, j) => (
              isReadOnly ? (
                <div key={`${i}-${j}`} className="flex items-center justify-center min-w-[75px] text-gray-200 font-mono text-lg px-2">
                  {Number(val).toFixed(4)}
                </div>
              ) : (
                <input 
                  key={`${i}-${j}`}
                  className="w-[65px] min-w-[65px] h-[45px] bg-transparent border border-slate-600 text-white text-center text-lg rounded focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent font-mono transition-colors"
                  type="text"
                  value={val}
                  onChange={(e) => onCellChange(i, j, e.target.value)}
                />
              )
            ))
          )}
        </div>
        
        {/* Paréntesis Derecho */}
        <div className="w-4 border-2 border-l-0 border-slate-400 rounded-r-[15px] ml-3 self-stretch flex-shrink-0"></div>
      </div>
    </div>
  );
};
