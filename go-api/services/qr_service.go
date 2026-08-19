package services

import (
	"errors"
	"interseguro/go-api/models"

	"gonum.org/v1/gonum/mat"
)

// Factorización Inteligente (Dinámica QR o LQ)
func ProcessMatrix(req *models.MatrixRequest) (*models.FactorizeResponse, error) {
	rows := len(req.Matrix)
	if rows == 0 {
		return nil, errors.New("la matriz no puede estar vacía")
	}
	cols := len(req.Matrix[0])

	for _, row := range req.Matrix {
		if len(row) != cols {
			return nil, errors.New("la matriz debe ser rectangular o cuadrada")
		}
	}

	data := make([]float64, 0, rows*cols)
	for _, row := range req.Matrix {
		data = append(data, row...)
	}
	mDense := mat.NewDense(rows, cols, data)

	if rows >= cols {
		// MODO QR (Para matrices altas o cuadradas)
		var qr mat.QR
		qr.Factorize(mDense)

		var qDense mat.Dense
		qr.QTo(&qDense)
		var rDense mat.Dense
		qr.RTo(&rDense)

		qRows, qCols := qDense.Dims()
		rRows, rCols := rDense.Dims()

		return &models.FactorizeResponse{
			Type:    "QR",
			QMatrix: denseToSlice(&qDense, qRows, qCols),
			RMatrix: denseToSlice(&rDense, rRows, rCols),
		}, nil

	} else {
		// MODO LQ (Para matrices anchas)
		var lq mat.LQ
		lq.Factorize(mDense)

		var lDense mat.Dense
		lq.LTo(&lDense)
		var qDense mat.Dense
		lq.QTo(&qDense)

		lRows, lCols := lDense.Dims()
		qRows, qCols := qDense.Dims()

		return &models.FactorizeResponse{
			Type:    "LQ",
			LMatrix: denseToSlice(&lDense, lRows, lCols),
			QMatrix: denseToSlice(&qDense, qRows, qCols),
		}, nil
	}
}

// Hack de Relleno de Ceros (Fuerza Bruta)
func ProcessMatrixPadded(req *models.MatrixRequest) (*models.FactorizeResponse, error) {
	rows := len(req.Matrix)
	if rows == 0 {
		return nil, errors.New("matriz vacía")
	}
	cols := len(req.Matrix[0])

	padRows := rows
	if rows < cols {
		padRows = cols // Rellenamos filas hasta que sea cuadrada
	}

	data := make([]float64, 0, padRows*cols)
	for i := 0; i < padRows; i++ {
		for j := 0; j < cols; j++ {
			if i < rows {
				data = append(data, req.Matrix[i][j])
			} else {
				data = append(data, 0.0) // Fila fantasma
			}
		}
	}

	mDense := mat.NewDense(padRows, cols, data)
	var qr mat.QR
	qr.Factorize(mDense)

	var qDense mat.Dense
	qr.QTo(&qDense)
	var rDense mat.Dense
	qr.RTo(&rDense)

	qRows, qCols := qDense.Dims()
	rRows, rCols := rDense.Dims()

	return &models.FactorizeResponse{
		Type:    "QR (Padded Hack)",
		QMatrix: denseToSlice(&qDense, qRows, qCols),
		RMatrix: denseToSlice(&rDense, rRows, rCols),
	}, nil
}

func denseToSlice(m *mat.Dense, r, c int) [][]float64 {
	slice := make([][]float64, r)
	for i := 0; i < r; i++ {
		slice[i] = make([]float64, c)
		for j := 0; j < c; j++ {
			slice[i][j] = m.At(i, j)
		}
	}
	return slice
}
