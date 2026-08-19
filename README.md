# Reto Técnico TI - Orquestador de Factorización Matricial

Este proyecto es una solución de arquitectura moderna basada en microservicios para la factorización matemática de matrices y el cálculo de métricas en tiempo real. 

El repositorio consiste en tres capas de microservicios contenerizados y altamente desacoplados.

## 🚀 Arquitectura del Proyecto

1. **Backend Principal (Go - Puerto 3001)**
   - API de altísimo rendimiento construida con **Fiber**.
   - Encargada del cómputo matemático intensivo usando la librería científica **Gonum**.
   - Expone la lógica de Factorización matricial de manera dinámica.

2. **Backend Estadístico (Node.js/Express - Puerto 3002)**
   - API construida con **Express.js**.
   - Recibe las matrices procesadas por Go y ejecuta un barrido algorítmico en $O(N \times M)$ en un solo paso para obtener las métricas de negocio (Suma, Promedio, Máximo, Mínimo y Validación de Diagonal).
   - Implementa un **Contrato de API Estricto** (retornando siempre llaves consistentes) facilitando la integración a consumidores con tipado fuerte como TypeScript o Angular.

3. **Frontend (React.js + Vite + Tailwind CSS - Puerto 8080)**
   - Single Page Application orquestadora.
   - Componentes modularizados bajo **Clean Architecture** (Hooks para peticiones, Componentes puros para vistas).
   - Grid dinámico completamente adaptativo en CSS (`minmax(0, 1fr)`) para garantizar una visualización impecable de las matrices matemáticas grandes en pantalla.

---

## 💻 Instrucciones de Despliegue

La solución completa está dockerizada y orquestada, por lo que su levantamiento no requiere instalación local de lenguajes.

```bash
# Iniciar todos los microservicios en segundo plano
docker-compose up --build -d
```
Una vez levantado, la interfaz gráfica principal estará disponible en: **http://localhost:8080**

---

## 🧠 Decisiones de Arquitectura y Matemáticas Avanzadas

Durante el desarrollo de esta prueba técnica, se tomaron decisiones orientadas al diseño de sistemas escalables (Big Data) más allá de un simple "código que funciona". Aquí detallo tres de ellas:

### 1. Factorización Inteligente (QR vs LQ Dinámico)
Geométricamente, la factorización estricta $A = QR$ está diseñada para matrices *Altas o Cuadradas* ($m \ge n$). Cuando se introduce una matriz ancha ($m < n$), las librerías matemáticas estrictas entran en pánico porque no hay suficientes grados de libertad espaciales para construir vectores ortogonales completos.

* **El Hack Matemático (Zero-Padding):** Una solución común es agregar filas "fantasmas" de ceros hasta hacerla cuadrada, sacar el QR, y luego cortar la fila nula. Hemos expuesto esta opción en un endpoint secundario (`/api/factorize-padded`) a modo de demostración.
* **El Modo Inteligente (La Arquitectura Principal):** Un sistema de producción real jamás utilizaría el relleno de ceros porque en matrices inmensas eso genera un colapso de Memoria RAM (OOM). Para mitigar esto, nuestra API de Go analiza dinámicamente las dimensiones: si $m \ge n$ computa **QR**, pero si detecta $m < n$ transita transparentemente a resolver la factorización **LQ** (optimizada para matrices anchas) y el Frontend muta su interfaz de manera fluida.

### 2. Extracción "Economy" (QR Reducida vs Completa)
Si operamos en un dataset de Machine Learning muy alto (ej. 1,000,000 x 5), la factorización **QR Completa** exigiría crear una matriz $Q$ de tamaño 1,000,000 x 1,000,000 consumiendo Terabytes de memoria RAM. 

Nuestro microservicio está optimizado para devolver el formato **Economy / QR Reducida**, extrayendo solamente los $N$ vectores base necesarios. Así, la API transfiere al cliente $Q_{red}$ ($m \times n$) y $R_{red}$ ($n \times n$), reduciendo drásticamente el peso del JSON payload y demostrando consideración por sistemas subdeterminados a gran escala.

### 3. Evitando la Sobreingeniería Frontend
La interfaz se desarrolló intencionalmente con **React + Vite** y manejo de estado local simple (`useState`). Aunque tecnologías como Angular, Next.js, TypeScript o Redux/ContextAPI son potentes, para el contexto de un solo orquestador en una sola vista, habrían representado *Overengineering*. 
Sin embargo, previendo la escalabilidad, se blindó el API en Node.js devolviendo contratos nulos en llaves estáticas (`{ r_stats: null, l_stats: {...} }`) preparándola perfectamente para ser consumida más adelante por tipados estrictos en TypeScript si la empresa lo requiriera.
