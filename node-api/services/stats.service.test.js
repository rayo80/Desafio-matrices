const { describe, it } = require('node:test');
const assert = require('node:assert');
const StatsService = require('./stats.service');

describe('StatsService', () => {
    it('debe calcular estadísticas correctamente para una matriz estándar', () => {
        const matrix = [
            [1, 2, 3],
            [4, 5, 6],
            [7, 8, 9]
        ];
        
        const stats = StatsService.calculateStats(matrix);
        
        assert.strictEqual(stats.max, 9);
        assert.strictEqual(stats.min, 1);
        assert.strictEqual(stats.sum, 45);
        assert.strictEqual(stats.average, 5);
        assert.strictEqual(stats.isDiagonal, false);
    });

    it('debe identificar una matriz diagonal correctamente', () => {
        const matrix = [
            [5, 0, 0],
            [0, 8, 0],
            [0, 0, 3]
        ];
        
        const stats = StatsService.calculateStats(matrix);
        
        assert.strictEqual(stats.isDiagonal, true);
        assert.strictEqual(stats.max, 8);
        assert.strictEqual(stats.min, 0);
        assert.strictEqual(stats.sum, 16);
    });

    it('debe rechazar como diagonal a matrices no cuadradas', () => {
        const matrix = [
            [5, 0, 0],
            [0, 8, 0]
        ];
        
        const stats = StatsService.calculateStats(matrix);
        
        assert.strictEqual(stats.isDiagonal, false);
    });

    it('debe devolver null para matrices vacías', () => {
        const stats = StatsService.calculateStats([]);
        assert.strictEqual(stats, null);
    });
});
