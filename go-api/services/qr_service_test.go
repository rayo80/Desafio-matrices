package services

import (
	"interseguro/go-api/models"
	"testing"
)

func TestProcessMatrix_Square(t *testing.T) {
	// Matriz Cuadrada (3x3) -> Debería disparar QR
	req := &models.MatrixRequest{
		Matrix: [][]float64{
			{12, -51, 4},
			{6, 167, -68},
			{-4, 24, -41},
		},
	}

	res, err := ProcessMatrix(req)
	if err != nil {
		t.Fatalf("Esperaba éxito, obtuve error: %v", err)
	}

	if res.Type != "QR" {
		t.Errorf("Esperaba tipo QR, obtuve %s", res.Type)
	}
	
	// Validar que se extrajo en modo Reducido (Economy)
	if len(res.QMatrix) != 3 || len(res.RMatrix) != 3 {
		t.Errorf("Las dimensiones de la matriz QR Reducida son incorrectas")
	}
}

func TestProcessMatrix_Wide(t *testing.T) {
	// Matriz Ancha (2x4) -> Debería disparar LQ
	req := &models.MatrixRequest{
		Matrix: [][]float64{
			{1, 2, 3, 4},
			{5, 6, 7, 8},
		},
	}

	res, err := ProcessMatrix(req)
	if err != nil {
		t.Fatalf("Esperaba éxito, obtuve error: %v", err)
	}

	if res.Type != "LQ" {
		t.Errorf("Esperaba tipo LQ, obtuve %s", res.Type)
	}

	// Validar que L es cuadrada (2x2) y Q es ancha (2x4)
	if len(res.LMatrix) != 2 || len(res.QMatrix) != 2 {
		t.Errorf("Las dimensiones de la matriz LQ Reducida son incorrectas")
	}
	if len(res.QMatrix[0]) != 4 {
		t.Errorf("La matriz Q debería tener 4 columnas, obtuve %d", len(res.QMatrix[0]))
	}
}

func TestProcessMatrix_Empty(t *testing.T) {
	// Matriz Vacía -> Debería lanzar error controlado
	req := &models.MatrixRequest{
		Matrix: [][]float64{},
	}
	_, err := ProcessMatrix(req)
	if err == nil {
		t.Errorf("Esperaba un error para matriz vacía, pero procesó exitosamente")
	}
}
