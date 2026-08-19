package handlers

import (
	"interseguro/go-api/models"
	"interseguro/go-api/services"

	"github.com/gofiber/fiber/v2"
)

// QRHandler actúa como un "Controller" en NestJS
type QRHandler struct {
	qrService services.IQRService
}

// NewQRHandler inyecta la dependencia del servicio
func NewQRHandler(service services.IQRService) *QRHandler {
	return &QRHandler{
		qrService: service,
	}
}

// FactorizeMatrix es el endpoint HTTP (POST)
func (h *QRHandler) FactorizeMatrix(c *fiber.Ctx) error {
	var req models.FactorizeRequest

	// Validar y parsear el JSON de entrada
	if err := c.BodyParser(&req); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
			"error": "Error al procesar el JSON de entrada. Asegúrate de enviar { \"matrix\": [[...]] }",
		})
	}

	// Ejecutar la lógica de negocio a través del servicio inyectado
	res, err := h.qrService.Factorize(&req)
	if err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
			"error": err.Error(),
		})
	}

	// Retornar código 200 con el resultado
	return c.Status(fiber.StatusOK).JSON(res)
}
