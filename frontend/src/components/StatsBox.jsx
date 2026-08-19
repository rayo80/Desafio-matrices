import React from 'react';

export const StatsBox = ({ stats }) => {
  if (!stats) return null;

  return (
    <div className="bg-[#1a2025] p-6 rounded-lg w-full mt-2 grid grid-cols-2 md:grid-cols-4 gap-6 border-l-4 border-accent">
      <div className="text-center">
        <strong className="text-accent block mb-2 text-xs uppercase tracking-wider">Máx</strong>
        <p className="text-gray-200 font-mono">{stats.max.toFixed(4)}</p>
      </div>
      <div className="text-center">
        <strong className="text-accent block mb-2 text-xs uppercase tracking-wider">Mín</strong>
        <p className="text-gray-200 font-mono">{stats.min.toFixed(4)}</p>
      </div>
      <div className="text-center">
        <strong className="text-accent block mb-2 text-xs uppercase tracking-wider">Promedio</strong>
        <p className="text-gray-200 font-mono">{stats.average.toFixed(4)}</p>
      </div>
      <div className="text-center">
        <strong className="text-accent block mb-2 text-xs uppercase tracking-wider">Diagonal</strong>
        <p className="text-gray-200 font-mono">{stats.isDiagonal ? '✅ Sí' : '❌ No'}</p>
      </div>
      <div className="text-center col-span-2 md:col-span-4 border-t border-slate-700 mt-2 pt-4">
        <strong className="text-accent block mb-2 text-xs uppercase tracking-wider">Suma Total</strong>
        <p className="text-gray-200 font-mono">{stats.sum.toFixed(4)}</p>
      </div>
    </div>
  );
};
