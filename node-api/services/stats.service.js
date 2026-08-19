class StatsService {
    calculateStats(matrix) {
        if (!matrix || matrix.length === 0 || matrix[0].length === 0) {
            return null;
        }
        
        let max = -Infinity;
        let min = Infinity;
        let sum = 0;
        let count = 0;
        let isDiagonal = true;

        const rows = matrix.length;
        const cols = matrix[0].length;

        // Si no es cuadrada, matemáticamente no es diagonal estricta
        if (rows !== cols) {
            isDiagonal = false;
        }

        for (let i = 0; i < rows; i++) {
            for (let j = 0; j < cols; j++) {
                const val = matrix[i][j];
                
                if (val > max) max = val;
                if (val < min) min = val;
                sum += val;
                count++;

                // Verificar diagonalidad (usamos 1e-10 de tolerancia por los decimales de JS)
                if (isDiagonal && i !== j && Math.abs(val) > 1e-10) {
                    isDiagonal = false;
                }
            }
        }

        return {
            max,
            min,
            average: sum / count,
            sum,
            isDiagonal
        };
    }

    processMatrices(qMatrix, rMatrix) {
        return {
            q_stats: this.calculateStats(qMatrix),
            r_stats: this.calculateStats(rMatrix)
        };
    }
}

module.exports = new StatsService();
