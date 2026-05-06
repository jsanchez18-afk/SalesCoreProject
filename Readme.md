# SalesCoreProject 🛍️

Un sistema completo de gestión de ventas con backend NestJS y frontend React. Diseñado como proyecto portafolio que demuestra mejores prácticas en desarrollo full-stack profesional.

![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat-square&logo=typescript)
![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=flat-square&logo=nestjs)
![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-336791?style=flat-square&logo=postgresql)

---

## 📋 Contenidos

- [Características](#características)
- [Estructura](#estructura-del-proyecto)
- [Requisitos](#requisitos)
- [Instalación](#instalación)
- [Configuración](#configuración)
- [Ejecución](#ejecución)
- [API](#endpoints-de-la-api)
- [Tecnologías](#tecnologías)

---

## ✨ Características

✅ **Backend profesional** con NestJS y arquitectura modular  
✅ **API RESTful** completamente documentada  
✅ **Base de datos** PostgreSQL con TypeORM  
✅ **Frontend moderno** con React + Vite  
✅ **Variables de entorno** con .env  
✅ **CORS configurado** para comunicación segura  
✅ **Código escalable** y fácil de mantener  
✅ **Estructura profesional** lista para producción

---

## 📁 Estructura del Proyecto

```
SalesCoreProject/
├── backend/                          # 🔧 NestJS Backend
│   ├── src/
│   │   ├── products/                 # Módulo de Productos
│   │   │   ├── dto/                  # Data Transfer Objects
│   │   │   ├── product.entity.ts     # Entidad de BD
│   │   │   ├── product.service.ts    # Lógica de negocios
│   │   │   ├── product.controller.ts # Controlador HTTP
│   │   │   ├── product.module.ts     # Módulo
│   │   ├── app.module.ts             # Módulo raíz
│   │   └── main.ts                   # Entry point
│   ├── dist/                         # Código compilado
│   ├── .env                          # Variables de entorno
│   ├── .env.example                  # Plantilla
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/                         # ⚛️ React Frontend
│   ├── src/
│   │   ├── components/               # Componentes React
│   │   ├── App.jsx                   # App principal
│   │   ├── main.jsx                  # Entry point
│   ├── public/                       # Activos estáticos
│   ├── package.json
│   └── vite.config.js
│
├── README.md                         # Este archivo
├── package.json                      # Config del monorepo
└── .gitignore
```

---

## 🔧 Requisitos

Necesitas tener instalado:

- **Node.js** v18+ ([descargar](https://nodejs.org))
- **npm** v9+ (viene con Node.js)
- **PostgreSQL** 12+ ([descargar](https://www.postgresql.org/download))

**Verifica:**
```bash
node --version
npm --version
psql --version
```

---

## 📦 Instalación

### 1. Clona el repositorio

```bash
git clone https://github.com/tu-usuario/SalesCoreProject.git
cd SalesCoreProject
```

### 2. Instala las dependencias

```bash
npm install
```

Esto instala dependencias en:
- Raíz (TypeScript)
- `backend/` (NestJS, TypeORM, etc.)
- `frontend/` (React, Vite, etc.)

---

## ⚙️ Configuración

### Backend

1. **Entra a la carpeta backend:**

```bash
cd backend
```

2. **Copia el archivo de ejemplo:**

```bash
cp .env.example .env
```

3. **Edita `backend/.env` con tus valores:**

```env
DATABASE_TYPE=postgres
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USER=postgres
DATABASE_PASSWORD=tu_password_aqui
DATABASE_NAME=salescore_db

NODE_ENV=development
API_PORT=3000

FRONTEND_URL=http://localhost:5173
```

4. **Crea la base de datos en PostgreSQL:**

```bash
psql -U postgres

postgres=# CREATE DATABASE salescore_db;
postgres=# \q
```

---

## 🚀 Ejecución

### ✅ Opción recomendada: Dos terminales

**Terminal 1 - Backend:**

```bash
npm run start:backend
```

Deberías ver:
```
🚀 Application is running on: http://localhost:3000
✅ CORS enabled for: http://localhost:5173
```

**Terminal 2 - Frontend (nueva terminal en la raíz):**

```bash
npm run start:frontend
```

Deberías ver:
```
VITE v8.0.10  ready in XXX ms
➜  Local:   http://localhost:5173/
```

### 📂 Acceso

- **Frontend:** http://localhost:5173/
- **Backend API:** http://localhost:3000/api

### 🛑 Detener

En cada terminal, presiona:
```bash
Ctrl + C
```

---

## 📚 Otros Comandos

```bash
# Construir backend para producción
npm run build:backend

# Construir frontend para producción
npm run build:frontend

# Lint del backend
npm run lint:backend

# Lint del frontend
npm run lint:frontend

# Tests del backend
npm run test:backend
```

---

## 🔌 Endpoints de la API

### Productos

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/api/products` | Obtener todos |
| `GET` | `/api/products/:id` | Obtener uno |
| `POST` | `/api/products` | Crear |
| `PUT` | `/api/products/:id` | Actualizar |
| `DELETE` | `/api/products/:id` | Eliminar |
| `POST` | `/api/products/:id/sell` | Disminuir stock |

### Ejemplo: Crear producto

```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Laptop Dell XPS 13",
    "price": 3500000,
    "stock": 10,
    "description": "Laptop de alto rendimiento"
  }'
```

### Ejemplo: Vender producto

```bash
curl -X POST http://localhost:3000/api/products/1/sell \
  -H "Content-Type: application/json" \
  -d '{
    "quantity": 2
  }'
```

---

## 🛠️ Tecnologías

### Backend
- **NestJS** - Framework TypeScript robusto
- **TypeORM** - ORM para PostgreSQL
- **PostgreSQL** - Base de datos relacional
- **@nestjs/config** - Gestión de variables de entorno

### Frontend
- **React 19** - Librería UI moderna
- **Vite** - Bundler ultrarrápido
- **Axios** - Cliente HTTP
- **CSS 3** - Estilos

### DevTools
- **TypeScript** - Tipado estático
- **ESLint** - Linter
- **Prettier** - Formateador

---

## 📋 Notas Importantes

- El archivo `.env` no se versionará en Git (aparece en `.gitignore`)
- Usa `.env.example` como referencia para la configuración
- Asegúrate que PostgreSQL está corriendo antes de iniciar el backend
- El frontend automáticamente conectará al backend en `http://localhost:3000`

---

## 🤝 Contribución

1. Fork el repositorio
2. Crea una rama: `git checkout -b feature/tuFeature`
3. Commit: `git commit -m 'Add tuFeature'`
4. Push: `git push origin feature/tuFeature`
5. Pull Request

---

## 📄 Licencia

UNLICENSED - Proyecto personal para portafolio

---

## 👤 Autor

**Juan S**

---

**¡Gracias por revisar este proyecto!** ⭐
