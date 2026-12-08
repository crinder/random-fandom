# Despliegue en VPS (Docker + PostgreSQL + Caddy + GitHub Actions CI/CD)

Este proyecto está configurado para construirse en **GitHub Actions** (publicando la imagen en **GHCR**) y desplegarse automáticamente por **SSH** en tu VPS usando **Docker Compose** + **Caddy**.

---

## 1. Preparar el VPS (una sola vez)

Conéctate por SSH a tu VPS y crea la carpeta de despliegue y el archivo `.env`:

```bash
sudo mkdir -p /opt/random-frontend
sudo chown -R $USER:$USER /opt/random-frontend
cd /opt/random-frontend
```

Crea `/opt/random-frontend/.env` (basado en `.env.example`):

```env
APP_IMAGE=ghcr.io/crinder/random-fandom:latest
APP_PORT=3000

POSTGRES_USER=random
POSTGRES_PASSWORD=PON_UNA_CONTRASENA_FUERTE_AQUI
POSTGRES_DB=random_fandom

CLOUDFLARE_R2_ACCOUNT_ID=...
CLOUDFLARE_R2_ACCESS_KEY_ID=...
CLOUDFLARE_R2_SECRET_ACCESS_KEY=...
CLOUDFLARE_R2_BUCKET_NAME=...
CLOUDFLARE_R2_PUBLIC_URL=...
```

> Si ya tienes otra app usando el puerto `3000` en el VPS, cambia `APP_PORT` a `3001`, `3002`, etc.

---

## 2. Configurar Caddy (`caddy-proxy` en Docker)

El servicio `app` de `docker-compose.yml` ya se conecta automáticamente a tu red externa **`proxy_network`** con el alias **`random-frontend`**.

Agrega este bloque a tu `Caddyfile` (en `/root/caddy/Caddyfile`):

```caddy
tu-dominio.com {
    reverse_proxy random-frontend:3000
}
```

Y recarga Caddy sin reiniciar el contenedor:

```bash
docker exec caddy-proxy caddy reload --config /etc/caddy/Caddyfile
```

---

## 3. Configurar Secrets en GitHub Actions

En GitHub ve a **Settings → Secrets and variables → Actions → New repository secret** y crea:

| Secret | Descripción | Ejemplo |
|---|---|---|
| `VPS_HOST` | IP o dominio de tu VPS | `123.45.67.89` |
| `VPS_USER` | Usuario SSH con permisos de Docker | `ubuntu` o `root` |
| `VPS_SSH_KEY` | Clave privada SSH (`id_ed25519`) autorizada en el VPS | `-----BEGIN OPENSSH PRIVATE KEY-----...` |
| `VPS_PORT` | *(Opcional)* Puerto SSH (por defecto `22`) | `22` |
| `VPS_DEPLOY_PATH` | *(Opcional)* Ruta en el VPS (por defecto `/opt/random-frontend`) | `/opt/random-frontend` |

Para generar una clave SSH dedicada para CI/CD en tu VPS:

```bash
ssh-keygen -t ed25519 -C "github-actions-deploy" -f ~/.ssh/github_deploy -N ""
cat ~/.ssh/github_deploy.pub >> ~/.ssh/authorized_keys
cat ~/.ssh/github_deploy   # Copia este contenido en el secret VPS_SSH_KEY
```

---

## 4. Desplegar

- Cada `git push` a la rama **`main`** dispara automáticamente el workflow:
  1. Construye la imagen Docker (Next.js standalone + Prisma 7).
  2. La sube a `ghcr.io/crinder/random-fandom:latest`.
  3. Copia `docker-compose.yml` al VPS, descarga la imagen, levanta PostgreSQL si no estaba corriendo, aplica los cambios de Prisma (`migrate deploy` si existen migraciones o `db push` si no) y reinicia la app.
  4. Verifica `GET /api/health` (Next.js + conexión a PostgreSQL).
- También puedes lanzarlo manualmente desde **GitHub → Actions → Build & Deploy to VPS → Run workflow**.

---

## 5. Probar localmente con Docker

```bash
docker build -t ghcr.io/crinder/random-fandom:latest .
docker compose up -d
```

Luego verifica `http://localhost:3000/api/health`.
