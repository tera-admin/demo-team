# docker-practica

Proyecto de práctica para aprender Docker y GitHub en equipo.

Incluye: página de login y listado de usuarios.  
Stack: Node.js + Express · JSON como base de datos · Docker

---

## Requisitos

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) instalado y corriendo

No se necesita tener Node.js instalado localmente.

---

## Cómo levantar el proyecto

```bash
# 1. Clonar el repositorio
git clone <url-del-repo>
cd docker-practica

# 2. Construir y levantar el contenedor
docker compose up --build

# 3. Abrir en el navegador
# http://localhost:3000
```

Para detener el proyecto:

```bash
docker compose down
```

---

## Credenciales de acceso

| Usuario | Contraseña |
|---------|------------|
| admin   | 1234       |

---

## Estructura del proyecto

```
├── Dockerfile           # Instrucciones para construir la imagen Docker
├── docker-compose.yml   # Configuración del entorno Docker
├── server.js            # Backend: Express + rutas API
├── package.json         # Dependencias de Node.js
├── data/
│   └── users.json       # Base de datos (archivo JSON)
└── public/
    ├── login.html       # Página de inicio de sesión
    └── users.html       # Listado de usuarios
```

---

## Nota sobre data/users.json

El archivo `data/users.json` se incluye en el repositorio como **seed inicial** (datos de prueba).  
Una vez que el equipo esté trabajando con datos reales, se debe agregar al `.gitignore` para evitar sobreescribir datos entre miembros del equipo.

Ver comentario en `.gitignore` para activar esta exclusión.

---

## Flujo de trabajo en equipo (GitHub Flow)

```
main              → rama estable, siempre funciona
feature/...       → cada nueva funcionalidad en su propia rama
```

1. Crear rama: `git checkout -b feature/nombre-funcionalidad`
2. Hacer cambios y commits
3. Push: `git push origin feature/nombre-funcionalidad`
4. Abrir Pull Request en GitHub
5. Revisión y merge a main
