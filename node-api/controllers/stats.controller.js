const StatsService = require('../services/stats.service');

class StatsController {
    static calculateStatistics(req, res) {
        try {
            const { type, q_matrix, r_matrix, l_matrix } = req.body;

            if (!q_matrix) {
                return res.status(400).json({ error: "Falta q_matrix en la petición" });
            }

            const qStats = StatsService.processMatrix(q_matrix);
            
            // Soporte dinámico para QR o LQ
            let secondStats = null;
            let secondKey = "";

            if (type === 'LQ') {
                if (!l_matrix) return res.status(400).json({ error: "Falta l_matrix para Factorización LQ" });
                secondStats = StatsService.processMatrix(l_matrix);
                secondKey = "l_stats";
            } else {
                if (!r_matrix) return res.status(400).json({ error: "Falta r_matrix para Factorización QR" });
                secondStats = StatsService.processMatrix(r_matrix);
                secondKey = "r_stats";
            }

            return res.json({
                q_stats: qStats,
                [secondKey]: secondStats
            });

        } catch (error) {
            return res.status(500).json({ error: error.message });
        }
    }
}

module.exports = StatsController;
