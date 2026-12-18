# Prueba MAVI | CRUD de Clientes

Aplicación web para crear, consultar, editar y eliminar clientes.

| Carpeta | Descripción | Tecnologías |
| --- | --- | --- |
| `backend-nextjs-react` | API REST | Next.js, Prisma, SQLite, Zod |
| `frontend-vue` | Interfaz web | Vue 3, Vite, TypeScript, Tailwind CSS |

## Requisitos

- Node.js 22 (22.22.2 o superior), 24 (24.15 o superior) o 26. Compruébalo con `node -v`
- npm (se instala con Node.js)
- Git

## Instalación

```bash
git clone https://github.com/Buguinator/prueba-mavi.git
cd prueba-mavi
```

El backend y el frontend deben estar en ejecución al mismo tiempo, cada uno en su propia terminal. Los comandos de cada sección parten de la raíz del proyecto (`prueba-mavi`).

### 1. Backend

1. Instala las dependencias:

   ```bash
   cd backend-nextjs-react
   npm install
   ```

2. Crea el archivo de variables de entorno (no hace falta modificarlo):

   ```bash
   cp .env.example .env
   ```

   En Windows con CMD, usa `copy .env.example .env`.

3. Ejecuta las migraciones de la base de datos:

   ```bash
   npx prisma migrate deploy
   ```

   La base de datos es SQLite, un archivo local: no necesitas instalar ningún servidor. El repositorio incluye `dev.db` con datos de ejemplo, por lo que es normal ver el mensaje `No pending migrations to apply`.

4. Levanta el servidor y deja la terminal abierta:

   ```bash
   npm run dev
   ```

Comprueba que <http://localhost:3000/api/clientes> devuelve la lista de clientes en JSON.

### 2. Frontend

1. En otra terminal, instala las dependencias:

   ```bash
   cd frontend-vue
   npm install
   ```

2. Levanta el servidor:

   ```bash
   npm run dev
   ```

3. Abre <http://localhost:5173> en el navegador.

### Solución de problemas

- **"No se pudieron cargar los clientes":** comprueba que el backend está en ejecución en el puerto 3000.
- **El puerto 3000 está ocupado:** libéralo, o cambia `http://localhost:3000` en `frontend-vue/vite.config.ts` por el puerto que muestre la terminal del backend.
- **El puerto 5173 está ocupado:** abre la dirección que muestre la terminal del frontend.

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
