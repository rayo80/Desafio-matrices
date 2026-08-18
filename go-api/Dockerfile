# Etapa 1: Construcción (Builder)
FROM golang:1.21-alpine AS builder

WORKDIR /app

# Copiamos solo los archivos de dependencias primero para cachear esta capa de Docker
COPY go.mod ./
# Al no tener go.sum localmente, descargamos todo
RUN go mod tidy && go mod download

# Copiar el resto del código
COPY . .

# Compilar el binario de forma optimizada
RUN CGO_ENABLED=0 GOOS=linux go build -o /go-api

# Etapa 2: Imagen Final Ultraligera (Distroless o Alpine)
FROM alpine:latest

WORKDIR /

# Copiar el binario compilado desde la etapa anterior
COPY --from=builder /go-api /go-api

# Exponer el puerto
EXPOSE 3001

# Ejecutar la aplicación
ENTRYPOINT ["/go-api"]
