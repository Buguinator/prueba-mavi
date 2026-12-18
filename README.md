# Prueba MAVI | CRUD de Clientes

Aplicación web para crear, consultar, editar y eliminar clientes.

| Carpeta | Descripción | Tecnologías |
| --- | --- | --- |
| `backend-nextjs-react` | API REST | Next.js, Prisma, SQLite, Zod |
| `frontend-vue` | Interfaz web | Vue 3, Vite, TypeScript, Tailwind CSS |

## Requisitos

- Node.js 22.18 o superior de la versión 22, o 24.12 en adelante
- npm
- Git

## Instalación

```bash
git clone https://github.com/Buguinator/prueba-mavi.git
cd prueba-mavi
```

El backend y el frontend se ejecutan al mismo tiempo, cada uno en su propia terminal. Los comandos parten de la raíz del proyecto.

### 1. Backend

```bash
cd backend-nextjs-react
npm install
cp .env.example .env
npx prisma migrate deploy
npm run dev
```

La API queda disponible en <http://localhost:3000/api/clientes>.

### 2. Frontend

En otra terminal:

```bash
cd frontend-vue
npm install
npm run dev
```

Abre <http://localhost:5173> en el navegador.

> El frontend redirige las peticiones de `/api` a `http://localhost:3000`. Si el backend usa otro puerto, actualízalo en `frontend-vue/vite.config.ts`.

## API

| Método | Ruta | Descripción |
| --- | --- | --- |
| `GET` | `/api/clientes` | Lista los clientes |
| `POST` | `/api/clientes` | Crea un cliente |
| `PUT` | `/api/clientes/:id` | Actualiza un cliente |
| `DELETE` | `/api/clientes/:id` | Elimina un cliente |

Cuerpo para `POST` y `PUT` (`telefono` es opcional):

```json
{
  "nombre_completo": "Ana Ejemplo",
  "email": "ana@example.com",
  "telefono": "555 010 1234",
  "empresa": "Empresa Uno"
}
```

## Autor

Ing. Jose de Jesus Arroyo Olalde
