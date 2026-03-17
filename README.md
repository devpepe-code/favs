# Favorcitos

Marketplace de servicios del hogar para Latinoamérica (TaskRabbit LatAm).

## Stack

- Next.js 14, TypeScript, Prisma, SQLite, Tailwind CSS, NextAuth

## Desarrollo local

1. Instala dependencias:
```bash
npm install
```

2. Crea el archivo `.env` (copia de `.env.example`):
```bash
cp .env.example .env
```

3. Configura la base de datos y ejecuta migraciones:
```bash
npx prisma migrate dev
npx prisma db seed
```

4. Inicia el servidor:
```bash
npm run dev
```

Abre [http://localhost:3001](http://localhost:3001).

## Deploy en Vercel

### 1. Subir a GitHub

```bash
git init
git add .
git commit -m "Initial commit - Favorcitos"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/favorcitos.git
git push -u origin main
```

### 2. Importar en Vercel

1. Ve a [vercel.com](https://vercel.com) e inicia sesión
2. "Add New" → "Project"
3. Importa el repositorio de GitHub
4. Configura las variables de entorno (ver abajo)
5. Deploy

### 3. Variables de entorno en Vercel

En el proyecto de Vercel → Settings → Environment Variables, añade:

| Variable | Valor | Notas |
|----------|-------|-------|
| `DATABASE_URL` | URL de tu base de datos | **Importante:** SQLite con `file:./dev.db` NO funciona en Vercel. Usa [Vercel Postgres](https://vercel.com/storage/postgres), [Neon](https://neon.tech) o [Supabase](https://supabase.com). Si cambias a Postgres, actualiza `prisma/schema.prisma` (provider: "postgresql") y crea nuevas migraciones. |
| `NEXTAUTH_SECRET` | `openssl rand -base64 32` | Secreto para sesiones |
| `NEXTAUTH_URL` | `https://tu-proyecto.vercel.app` | URL de tu deploy |

### 4. Base de datos en producción

Para Vercel necesitas una base de datos alojada. Opciones:

- **Vercel Postgres**: Integración directa en el dashboard
- **Neon**: Gratis para empezar, compatible con Prisma
- **Supabase**: Postgres gratuito

Tras crear la DB, obtén la URL de conexión y configúrala como `DATABASE_URL`. Si usas Postgres en lugar de SQLite, cambia en `prisma/schema.prisma`:

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

Luego genera migraciones para Postgres y ejecútalas en la DB de producción.
