# Mi Salud

Sistema de gestión de salud desarrollado con arquitectura full stack y completamente dockerizado.

---

# Tecnologías utilizadas

- **Frontend:** React + Vite + Nginx
- **Backend:** Spring Boot
- **Base de datos:** PostgreSQL
- **Contenedores:** Docker
- **Persistencia de archivos:** Volúmenes montados en `/opt/mi-salud-storage`

---

# Arquitectura del proyecto

El proyecto está compuesto por los siguientes servicios:

- `frontend`: aplicación React servida con Nginx.
- `backend`: API REST desarrollada en Spring Boot.
- `db`: base de datos PostgreSQL.
- `mi-salud-storage`: almacenamiento persistente para:
  - documentos médicos, imágenes diagnósticas, resultados de laboratorio
  - fotos de perfil
  - datos de la base de datos

---

# Requisitos previos

- Ubuntu Linux
- Acceso a terminal con permisos sudo
- Git
- Docker
---

# Instalación paso a paso

# 1. Clonar el repositorio

```bash
git clone https://github.com/JairoMolano/mi-salud-project
```

Entrar al directorio del proyecto:

```bash
cd mi-salud-project
```

---

# 2. Configurar variables de entorno

El proyecto incluye un archivo de ejemplo:

```bash
.env.example
```

Crear el archivo `.env` basado en el ejemplo:

```bash
cp .env.example .env
```

Editar las variables necesarias:

```bash
nano .env
```

---

# 3. Configurar almacenamiento persistente

## IMPORTANTE

El proyecto utiliza almacenamiento persistente para documentos médicos, imágenes e información de la base de datos.

El repositorio incluye la carpeta:

```bash
mi-salud-storage
```

Esta carpeta debe moverse a `/opt` para que los contenedores funcionen correctamente.

## Mover la carpeta a `/opt`

Desde la raíz del proyecto ejecutar:

```bash
sudo rsync -av mi-salud-storage/ /opt/mi-salud-storage/
```

Al finalizar, la estructura debe quedar así:

```bash
/opt/mi-salud-storage
```

---

## Crear carpeta para PostgreSQL

La carpeta `db-data` no se incluye en el repositorio porque almacenará los datos persistentes de PostgreSQL.

Crear la carpeta ejecutando:

```bash
sudo mkdir -p /opt/mi-salud-storage/db-data
```

---

# 4. Asignar permisos al almacenamiento

Ejecutar:

```bash
sudo chown -R 1000:1000 /opt/mi-salud-storage
```

```bash
sudo chmod -R 775 /opt/mi-salud-storage
```

---

# 5. Construir y levantar el proyecto

## Build de contenedores

```bash
docker compose build
```

## Levantar servicios

```bash
docker compose up -d
```

---

# Verificar contenedores

```bash
docker ps
```

Deberían aparecer los servicios:

- frontend
- backend
- postgres

---

# Acceso a la aplicación

## Frontend

```text
http://IP_O_DOMINIO
```

## Backend API

```text
http://IP_O_DOMINIO:8080
```

---

# Estructura general del proyecto

```text
/mi-salud-project
├── backend
│   ├── Dockerfile
│   └── Spring Boot API
│
├── frontend
│   ├── Dockerfile
│   ├── nginx.conf
│   └── React + Vite
│
├── docker-compose.yml
├── .env
└── .gitignore

/opt
└── mi-salud-storage
    ├── db-data
    ├── profile-pictures
    └── documents
```

---


# Notas importantes

- El proyecto está diseñado para ejecutarse completamente con Docker.
- No es necesario instalar Java, Node.js o PostgreSQL localmente.
- El backend utiliza Spring Security + JWT.
- El frontend es servido mediante Nginx dentro del contenedor.
- Los documentos médicos se almacenan físicamente fuera del repositorio en `/opt/mi-salud-storage`.
- La carpeta `mi-salud-storage` ya viene incluida en el repositorio para facilitar la importación de datos de prueba.

---

# Licencia

Proyecto académico / demostrativo.
