package models

type MatrixRequest struct {
	Matrix [][]float64 `json:"matrix"`
}

type FactorizeResponse struct {
	Type    string      `json:"type"` // "QR" o "LQ"
	QMatrix [][]float64 `json:"q_matrix"`
	RMatrix [][]float64 `json:"r_matrix,omitempty"`
	LMatrix [][]float64 `json:"l_matrix,omitempty"`
}
