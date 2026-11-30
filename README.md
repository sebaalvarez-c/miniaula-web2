# MiniAula

Mini LMS para Ingeniería Web 2. Permite a instructores crear cursos con lecciones y cuestionarios, y a estudiantes inscribirse y avanzar secuencialmente.

## Inicio rápido con Docker

Desde PowerShell, en la raíz del repositorio. Completa las variables requeridas en `.env` antes de iniciar Docker:

```powershell
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
notepad .env
docker compose up --build
```

Este comando construye y deja los servicios activos en primer plano; mantén esa terminal abierta. Para ejecutarlos en segundo plano, usa `docker compose up -d --build`. Puedes revisar el estado desde otra terminal con `docker compose ps`.

Compose levanta PostgreSQL, la API y el frontend. Cuando los tres servicios estén activos, abre `http://localhost/login` para iniciar sesión o `http://localhost/register` para crear una cuenta.

Para ver los logs de los servicios:

```powershell
docker compose logs -f
```

Para detenerlos sin borrar los datos de PostgreSQL:

```powershell
docker compose down
```

## Desarrollo local por separado

Este modo ejecuta el backend y el frontend localmente; requiere Node.js con npm y una base PostgreSQL accesible desde Windows, configurada en `api/.env`.

Prepara las variables del backend (una sola vez):

```powershell
if (-not (Test-Path api/.env)) { Copy-Item api/.env.example api/.env }
```

En una terminal, inicia la API:

```powershell
cd api
npm install
npm run start:dev
```

En otra terminal, inicia Vite:

```powershell
cd web
npm install
npm run dev
```

Abre `http://localhost:5173`. Vite reenvía las solicitudes `/api` al backend en `http://localhost:3000`.

> La base de datos de Docker no publica el puerto 5432 en el host. Para ejecutar la API local y PostgreSQL en Docker a la vez, hay que publicar ese puerto en el servicio `postgres` del `docker-compose.yml` y configurar `api/.env` con `DB_HOST=localhost` y `DB_PORT=5432`. En el modo de inicio rápido, no hace falta: Docker conecta los tres servicios dentro de su red.

| Servicio   | URL                              |
|------------|----------------------------------|
| Frontend   | http://localhost                 |
| API        | http://localhost:3000/api        |
| Swagger    | http://localhost:3000/api/docs   |

## Variables de entorno

Crear `.env` en la raíz del proyecto basándose en `.env.example`:

```
POSTGRES_DB=miniaula
POSTGRES_USER=postgres
POSTGRES_PASSWORD=change_me
JWT_SECRET=change_me_to_a_long_random_string
DB_SYNCHRONIZE=true
```

`JWT_SECRET` y `POSTGRES_PASSWORD` son obligatorios con Docker Compose. `DB_SYNCHRONIZE` debe ser `false` en producción (requiere migraciones); el seed y el desarrollo local usan `true`.

> `.env` es local y está excluido de Git. Para CI o desarrollo, créalo a partir de `.env.example` y configura valores propios. No subas contraseñas ni secretos reales.

## Usuarios de prueba (seed automático en una base vacía)

| Email                    | Contraseña | Rol        |
|--------------------------|------------|------------|
| instructor1@mini.com     | Test1234!  | Instructor |
| instructor2@mini.com     | Test1234!  | Instructor |
| student1@mini.com        | Test1234!  | Estudiante |
| student2@mini.com        | Test1234!  | Estudiante |
| student3@mini.com        | Test1234!  | Estudiante |

El seed se ejecuta automáticamente al iniciar la API; no hay un comando manual separado. Al levantar Docker Compose, la API lo ejecuta durante su arranque. En una base vacía crea 2 instructores, 3 estudiantes y 3 cursos publicados, cada uno con 5 lecciones (4 de contenido y 1 cuestionario con 5 preguntas). Si la base ya contiene usuarios y cursos, no vuelve a crear esos datos. El registro público siempre crea cuentas de estudiante; las cuentas de instructor provienen del seed. Usa estas credenciales solo en desarrollo o demostración local.

## Video de demostración

El video del proyecto fue entregado por separado al docente.

## Entrega final

La versión del proyecto para entrega se identifica con la etiqueta Git `v1.0.0`.

## Stack

| Capa       | Tecnología                                      |
|------------|-------------------------------------------------|
| Backend    | NestJS · TypeScript · TypeORM · PostgreSQL      |
| Frontend   | React + Vite · TypeScript · Tailwind CSS        |
| Auth       | JWT (Bearer) · Passport                         |
| Infra      | Docker Compose · nginx (reverse proxy)          |

## Arquitectura

```
api/
  src/
    auth/          # Registro, login, JWT
    users/         # Perfil (/users/me)
    cursos/        # CRUD de cursos, catálogo, panel
    lecciones/     # CRUD y reorden de lecciones, acceso secuencial
    cuestionarios/ # Preguntas y lógica de cuestionarios
    inscripciones/ # Inscripción y progreso
    common/        # Guards, decoradores, filtros y tipos compartidos
    config/        # Secreto JWT
    database/      # Seed
web/
  src/
    context/       # AuthContext (sesión persistente)
    services/      # Capa axios (nunca fetch directo en componentes)
    hooks/         # useAuth
    components/    # UI reutilizable
    pages/
      student/     # Login, Registro, Catálogo, Lección, Quiz, Mis cursos, Perfil
      instructor/  # Mis cursos, Editor de curso, Editor de lección, Panel
```

## Reglas de negocio

| Código | Descripción                                                                      |
|--------|----------------------------------------------------------------------------------|
| RN-01  | Acceso secuencial a lecciones verificado en el servidor                          |
| RN-02  | Calificación del cuestionario calculada en el servidor; respuestas nunca al cliente |
| RN-03  | Máximo 3 intentos por cuestionario; se guarda la mejor nota                      |
| RN-04  | No se puede inscribir dos veces al mismo curso (409)                             |
| RN-05  | No se puede publicar un curso sin lecciones (422)                                |
| RN-06  | Un curso con inscritos no se puede eliminar, solo archivar (409)                 |
| RN-07  | El instructor solo modifica sus propios recursos (403)                           |
| RN-08  | El estudiante solo ve su propio progreso                                         |
| RN-09  | Reordenar lecciones exige propiedad, lista completa y es transaccional           |
