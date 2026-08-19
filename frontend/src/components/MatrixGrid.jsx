import React from 'react';

export const MatrixGrid = ({ matrix, isReadOnly, onCellChange }) => {
  const cols = matrix[0].length;

  return (
    <div className="flex items-center justify-center my-4 w-full">
      <div className="w-4 border-2 border-r-0 border-slate-400 rounded-l-[15px] mr-4 self-stretch"></div>
      <div 
        className="grid gap-2" 
        style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, auto))` }}
      >
        {matrix.map((row, i) => 
          row.map((val, j) => (
            isReadOnly ? (
              <div key={`${i}-${j}`} className="flex items-center justify-center min-w-[75px] text-gray-200 font-mono text-lg">
                {Number(val).toFixed(4)}
              </div>
            ) : (
              <input 
                key={`${i}-${j}`}
                className="w-[65px] h-[45px] bg-transparent border border-slate-600 text-white text-center text-lg rounded focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent font-mono transition-colors"
                type="text"
                value={val}
                onChange={(e) => onCellChange(i, j, e.target.value)}
              />
            )
          ))
        )}
      </div>
      <div className="w-4 border-2 border-l-0 border-slate-400 rounded-r-[15px] ml-4 self-stretch"></div>
    </div>
  );
};
