const statsService = require('../services/stats.service');

class StatsController {
    calculate(req, res) {
        try {
            const { q_matrix, r_matrix } = req.body;

            // Validación de entrada
            if (!q_matrix || !r_matrix) {
                return res.status(400).json({ 
                    error: "Faltan las matrices q_matrix o r_matrix en el cuerpo de la petición JSON." 
                });
            }

            // Llamada al servicio
            const stats = statsService.processMatrices(q_matrix, r_matrix);
            
            return res.status(200).json(stats);
        } catch (error) {
            return res.status(500).json({ 
                error: "Error interno procesando las estadísticas.", 
                details: error.message 
            });
        }
    }
}

module.exports = new StatsController();
