package main

import (
	"log"

	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/fiber/v2/middleware/cors"
	"github.com/gofiber/fiber/v2/middleware/logger"
	"github.com/gofiber/fiber/v2/middleware/recover"

	"interseguro/go-api/handlers"
	"interseguro/go-api/services"
)

func main() {
	// Inicializar la aplicación de Fiber
	app := fiber.New(fiber.Config{
		AppName: "Interseguro QR Go-API",
	})

	// Middlewares esenciales
	app.Use(logger.New())  // Logs de peticiones
	app.Use(recover.New()) // Evita que la app crashee si hay un panic
	app.Use(cors.New())    // Importante para que el Frontend de React pueda consumirlo

	// Inyección de Dependencias (El núcleo de la arquitectura limpia)
	qrService := services.NewQRService()
	qrHandler := handlers.NewQRHandler(qrService)

	// Definición de Rutas
	api := app.Group("/api")
	api.Post("/factorize", qrHandler.FactorizeMatrix)
	api.Post("/factorize-padded", qrHandler.FactorizePadded)

	// Endpoint de comprobación de salud (Health check)
	api.Get("/health", func(c *fiber.Ctx) error {
		return c.SendString("Go API is running perfectly!")
	})

	// Levantar el servidor en el puerto 3001
	log.Println("Arrancando el servidor Go en http://localhost:3001")
	log.Fatal(app.Listen(":3001"))
}
