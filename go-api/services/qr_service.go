package services

import (
	"errors"

	"gonum.org/v1/gonum/mat"
	"interseguro/go-api/models"
)

// IQRService es la interfaz que define el contrato del servicio
type IQRService interface {
	Factorize(req *models.FactorizeRequest) (*models.FactorizeResponse, error)
}

// qrService es la implementación de la interfaz
type qrService struct{}

// NewQRService actúa como el constructor inyectable
func NewQRService() IQRService {
	return &qrService{}
}

// Factorize implementa la lógica central de la prueba matemática
func (s *qrService) Factorize(req *models.FactorizeRequest) (*models.FactorizeResponse, error) {
	rows := len(req.Matrix)
	if rows == 0 {
		return nil, errors.New("la matriz no puede estar vacía")
	}
	cols := len(req.Matrix[0])

	// 1. Validar que la matriz sea rectangular y válida
	for _, row := range req.Matrix {
		if len(row) != cols {
			return nil, errors.New("todas las filas de la matriz deben tener la misma cantidad de columnas")
		}
	}

	// 2. Convertir el array 2D de Go a la estructura Dense de Gonum
	data := make([]float64, 0, rows*cols)
	for _, row := range req.Matrix {
		data = append(data, row...)
	}
	
	a := mat.NewDense(rows, cols, data)
	
	// 3. Ejecutar Factorización QR
	var qr mat.QR
	qr.Factorize(a)

	// 4. Extraer las matrices Q y R resultantes
	var q mat.Dense
	qr.QTo(&q) // Extrae la matriz ortogonal Q

	var r mat.Dense
	qr.RTo(&r) // Extrae la matriz triangular R

	// 5. Devolver la respuesta en un formato JSON amigable
	return &models.FactorizeResponse{
		Q: denseToSlice(&q),
		R: denseToSlice(&r),
	}, nil
}

// Helper para convertir la matriz de Gonum a array nativo de Go
func denseToSlice(d *mat.Dense) [][]float64 {
	r, c := d.Dims()
	result := make([][]float64, r)
	for i := 0; i < r; i++ {
		result[i] = make([]float64, c)
		for j := 0; j < c; j++ {
			result[i][j] = d.At(i, j)
		}
	}
	return result
}
