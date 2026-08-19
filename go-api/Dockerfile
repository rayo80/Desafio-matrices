FROM golang:1.21-alpine AS builder
WORKDIR /app
COPY . .
RUN go mod tidy && go mod download
RUN CGO_ENABLED=0 GOOS=linux go build -o /go-api
FROM alpine:latest
WORKDIR /
COPY --from=builder /go-api /go-api
EXPOSE 3001
ENTRYPOINT ["/go-api"]
