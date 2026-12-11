<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/banner-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="./docs/assets/banner-light.svg">
  <img src="./docs/assets/banner-dark.svg" alt="Mi Salud v2 — Arquitectura Desacoplada Docker" width="100%">
</picture>

<p align="left">
  <img src="https://img.shields.io/badge/Frontend-React_%2B_Vite_%2B_Nginx-1E3A8A?style=flat-square" alt="React Vite Nginx"/>
  <img src="https://img.shields.io/badge/Backend-Spring_Boot_%2B_JWT-0F766E?style=flat-square" alt="Spring Boot JWT"/>
  <img src="https://img.shields.io/badge/Database-PostgreSQL_16_Alpine-0EA5E9?style=flat-square" alt="PostgreSQL 16"/>
  <img src="https://img.shields.io/badge/Role-AI--Native_Architecture-0F172A?style=flat-square" alt="AI-Native Architecture"/>
</p>

> **Evolución arquitectónica desacoplada y containerizada de [Project-Mi-Salud](https://github.com/jmolanoo/Project-Mi-Salud)**, migrando de un monolito Thymeleaf/MySQL a una arquitectura moderna **SPA React (Nginx) + API REST Spring Boot (JWT) + PostgreSQL 16 + Docker Compose**.

---

## Enfoque y Transparencia de Autoría (AI-Native Engineering)

Este repositorio documenta una **exploración arquitectónica dirigida mediante agentes de IA**:
- **Mi rol directo:** definición de requisitos, diseño de la arquitectura objetivo (separación SPA + API REST + contenedores), reglas de persistencia (`/opt/mi-salud-storage`), variables de entorno y validación funcional/infraestructura.
- **Código base propio de referencia:** la implementación manual escrita desde cero del dominio clínico se encuentra en [jmolanoo/Project-Mi-Salud](https://github.com/jmolanoo/Project-Mi-Salud).

---

## Comparativa: Monolito vs. Arquitectura Desacoplada

| Dimensión | `Project-Mi-Salud` (v1 Propia) | `mi-salud-project` (v2 Desacoplada) |
| :--- | :--- | :--- |
| **Patrón** | Monolito MVC server-side | SPA desacoplada + API REST stateless |
| **Frontend** | Thymeleaf + HTML/CSS/JS | React + Vite + Tailwind + Zustand + React Query servida por Nginx |
| **Autenticación** | Sesión server-side + filtro custom | Tokens **JWT** (`JWT_SECRET`, `JWT_EXPIRATION`) |
| **Base de datos** | MySQL local | **PostgreSQL 16 Alpine** con healthcheck (`pg_isready`) |
| **Empaquetado** | JAR/WAR Maven manual | **Docker Compose** (3 servicios en red puente `mi-salud-network`) |

---

## Topología Docker Compose

```mermaid
flowchart LR
  User["Cliente Web (:80)"] --> FE["Servicio frontend (React Build + Nginx)"]
  FE -->|"API REST + JWT"| BE["Servicio backend (Spring Boot :8080)"]
  BE -->|"JDBC :5432"| PG[("Servicio postgres (postgres:16-alpine)")]
  BE -.->|"Volúmenes"| Storage["/opt/mi-salud-storage (documents / profile-pictures)"]
  PG -.->|"Volumen + pg_hba.conf"| DBData["/opt/mi-salud-storage/db-data"]
```

---

## Decisiones de Ingeniería y Trade-offs

| Decisión Técnica | Alternativa Descartada | Justificación | Trade-off Asumido |
| :--- | :--- | :--- | :--- |
| **3 contenedores aislados en `mi-salud-network`** | Despliegue en host único sin contenedores | Reproducibilidad total entre entornos sin requerir Java/Node/PostgreSQL instalados en el host | Requiere Docker Engine y preparación previa de volúmenes en `/opt` |
| **Volúmenes físicos en `/opt/mi-salud-storage`** | Almacenamiento dentro de contenedores efímeros | Evita pérdida de documentos clínicos, fotos de perfil y datos PostgreSQL al reconstruir imágenes | El host Linux necesita permisos `1000:1000` sobre `/opt/mi-salud-storage` |
| **Healthcheck en `postgres` + `depends_on`** | Arranque paralelo sin espera | Garantiza que el backend Spring Boot inicie solo cuando PostgreSQL acepta conexiones | Aumenta unos segundos el arranque inicial frío |

---

## Despliegue Local con Docker Compose

### 1. Clonar y configurar variables de entorno
```bash
git clone https://github.com/jmolanoo/mi-salud-project
cd mi-salud-project
cp .env.example .env
# Editar .env con POSTGRES_*, JWT_SECRET, MAIL_* y CORS_ALLOWED_ORIGINS
```

### 2. Preparar almacenamiento persistente en el host
El proyecto monta documentos clínicos, imágenes y datos de PostgreSQL en `/opt/mi-salud-storage`:

```bash
sudo rsync -av mi-salud-storage/ /opt/mi-salud-storage/
sudo mkdir -p /opt/mi-salud-storage/db-data
sudo chown -R 1000:1000 /opt/mi-salud-storage
sudo chmod -R 775 /opt/mi-salud-storage
```

### 3. Construir y levantar los 3 servicios
```bash
docker compose build
docker compose up -d
docker ps
```
Servicios activos esperados: `mi-salud-frontend` (`http://localhost`), `mi-salud-backend` (`http://127.0.0.1:8080`) y `mi-salud-postgres` (`127.0.0.1:5432`).

---

## Limitaciones Conocidas y Roadmap

- Configurar HTTPS/TLS con certificado en Nginx para despliegues públicos en producción.
- Migrar rutas absolutas de `/opt/mi-salud-storage` a volúmenes nombrados opcionales en `docker-compose.yml` para facilitar ejecución directa en Windows/macOS sin ajustes de ruta.
- Añadir pipeline CI (GitHub Actions) para validar `docker compose build` y pruebas de API.
