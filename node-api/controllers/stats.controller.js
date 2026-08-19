const StatsService = require('../services/stats.service');

class StatsController {
    static calculate(req, res) {
        try {
            const { type, q_matrix, r_matrix, l_matrix } = req.body;

            if (!q_matrix) {
                return res.status(400).json({ error: "Falta q_matrix en la petición" });
            }

            const qStats = StatsService.calculateStats(q_matrix);
            
            // Contrato Estricto de API (Mejor soporte para TypeScript en Frontends)
            let rStats = null;
            let lStats = null;

            if (type === 'LQ') {
                if (!l_matrix) return res.status(400).json({ error: "Falta l_matrix para Factorización LQ" });
                lStats = StatsService.calculateStats(l_matrix);
            } else {
                if (!r_matrix) return res.status(400).json({ error: "Falta r_matrix para Factorización QR" });
                rStats = StatsService.calculateStats(r_matrix);
            }

            return res.json({
                q_stats: qStats,
                r_stats: rStats,
                l_stats: lStats
            });

        } catch (error) {
            return res.status(500).json({ error: error.message });
        }
    }
}

module.exports = StatsController;
