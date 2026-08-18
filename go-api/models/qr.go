package models

// FactorizeRequest representa el JSON que envía el Frontend
type FactorizeRequest struct {
	Matrix [][]float64 `json:"matrix"`
}

// FactorizeResponse representa la respuesta con Q y R
type FactorizeResponse struct {
	Q [][]float64 `json:"q_matrix"`
	R [][]float64 `json:"r_matrix"`
}
