import React from 'react';

export const MatrixGrid = ({ matrix, isReadOnly, onCellChange }) => {
  const cols = matrix[0].length;

  return (
    <div className="w-full overflow-x-auto pb-4 flex justify-start md:justify-center">
      {/* inline-flex y min-w-max aseguran que este bloque crezca exactamente a la medida de sus hijos (cero aplastamiento) */}
      <div className="inline-flex items-center min-w-max px-2">
        <div className="w-4 border-2 border-r-0 border-slate-400 rounded-l-[15px] mr-3 self-stretch flex-shrink-0"></div>
        
        <div 
          className="grid gap-2" 
          /* Forzamos el ancho estricto de las celdas a 65px (o 'auto' para readonly) para evitar encogimientos */
          style={{ gridTemplateColumns: `repeat(${cols}, ${isReadOnly ? 'auto' : '65px'})` }}
        >
          {matrix.map((row, i) => 
            row.map((val, j) => (
              isReadOnly ? (
                <div key={`${i}-${j}`} className="flex items-center justify-center min-w-[80px] text-gray-200 font-mono text-lg px-2">
                  {Number(val).toFixed(4)}
                </div>
              ) : (
                <input 
                  key={`${i}-${j}`}
                  className="w-full h-[45px] bg-transparent border border-slate-600 text-white text-center text-lg rounded focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent font-mono transition-colors"
                  type="text"
                  value={val}
                  onChange={(e) => onCellChange(i, j, e.target.value)}
                />
              )
            ))
          )}
        </div>
        
        <div className="w-4 border-2 border-l-0 border-slate-400 rounded-r-[15px] ml-3 self-stretch flex-shrink-0"></div>
      </div>
    </div>
  );
};
