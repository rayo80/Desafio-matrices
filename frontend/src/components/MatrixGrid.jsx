import React from 'react';

export const MatrixGrid = ({ matrix, isReadOnly, onCellChange }) => {
  const cols = matrix[0].length;

  return (
    <div className="w-full flex items-center justify-center my-4">
      {/* Paréntesis Izquierdo */}
      <div className="w-3 md:w-4 border-2 border-r-0 border-slate-400 rounded-l-[15px] mr-2 md:mr-3 self-stretch flex-shrink-0"></div>
      
      {/* Cuadrícula Fluida y Dinámica (1fr reparte el espacio equitativamente como porcentaje) */}
      <div 
        className="grid gap-1 md:gap-2 w-full" 
        style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      >
        {matrix.map((row, i) => 
          row.map((val, j) => (
            isReadOnly ? (
              /* min-w-0 y truncate permiten que el texto se adapte sin romper el grid */
              <div key={`${i}-${j}`} className="flex items-center justify-center min-w-0 text-gray-200 font-mono text-xs sm:text-sm md:text-base px-1 truncate">
                {Number(val).toFixed(4)}
              </div>
            ) : (
              /* min-w-0 es la clave mágica para evitar que el <input> se niegue a encogerse */
              <input 
                key={`${i}-${j}`}
                className="w-full min-w-0 h-8 md:h-[45px] bg-transparent border border-slate-600 text-white text-center text-xs sm:text-sm md:text-base rounded focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent font-mono transition-colors p-0 m-0"
                type="text"
                value={val}
                onChange={(e) => onCellChange(i, j, e.target.value)}
              />
            )
          ))
        )}
      </div>
      
      {/* Paréntesis Derecho */}
      <div className="w-3 md:w-4 border-2 border-l-0 border-slate-400 rounded-r-[15px] ml-2 md:ml-3 self-stretch flex-shrink-0"></div>
    </div>
  );
};
