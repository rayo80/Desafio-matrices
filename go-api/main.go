package main

import (
	"log"

	"interseguro/go-api/handlers"

	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/fiber/v2/middleware/cors"
	"github.com/gofiber/fiber/v2/middleware/logger"
	"github.com/gofiber/fiber/v2/middleware/recover"
)

func main() {
	app := fiber.New()

	// Middlewares
	app.Use(logger.New())
	app.Use(recover.New())
	app.Use(cors.New(cors.Config{
		AllowOrigins: "*",
		AllowHeaders: "Origin, Content-Type, Accept",
	}))

	// Inicializar el manejador (sin dependencias extrañas)
	qrHandler := handlers.NewQRHandler()

	// Definición de Rutas
	api := app.Group("/api")
	api.Post("/factorize", qrHandler.Factorize)
	api.Post("/factorize-padded", qrHandler.FactorizePadded)

	// Endpoint de comprobación de salud (Health check)
	api.Get("/health", func(c *fiber.Ctx) error {
		return c.JSON(fiber.Map{
			"status": "ok",
		})
	})

	log.Println("Microservicio Go iniciado en el puerto 3001")
	log.Fatal(app.Listen(":3001"))
}
