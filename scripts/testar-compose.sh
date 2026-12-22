#!/usr/bin/env bash
# Sobe o Compose do zero e confere app, migrations e persistência (CA-INF-01).
# Usa projeto, portas e volume próprios: não toca no ambiente de desenvolvimento.
set -euo pipefail
cd "$(dirname "$0")/.."

tmp=$(mktemp -d)
export APP_PORT=3200 POSTGRES_PORT=55439 MAILPIT_SMTP_PORT=11025 MAILPIT_WEB_PORT=18025
export BETTER_AUTH_URL="http://localhost:$APP_PORT"
export CARDS_SYNC=off # o teste não depende do Scryfall
sed -e "s/^POSTGRES_PASSWORD=$/POSTGRES_PASSWORD=$(openssl rand -hex 16)/" \
  -e "s/^BETTER_AUTH_SECRET=$/BETTER_AUTH_SECRET=$(openssl rand -hex 32)/" .env.example >"$tmp/env"

compose() { docker compose -p magic-collectools-teste --env-file "$tmp/env" "$@"; }
sql() { compose exec -T db psql -U magic -d magic_collectools -v ON_ERROR_STOP=1 -Atqc "$1"; }
falhar() { echo "FALHOU: $1" >&2; compose logs --tail 40 >&2; exit 1; }
trap 'compose down -v --rmi local >/dev/null 2>&1 || true; rm -rf "$tmp"' EXIT

# Nos pipes, sem `grep -q`: ele sai antes do fim, e o pipefail acusaria erro no comando anterior.
saudavel() {
  [[ $(curl -s --max-time 10 "http://localhost:$APP_PORT/api/health") == '{"status":"ok"}' ]]
}

echo "1. Subida do zero"
compose up -d --build --wait app mailpit || falhar "o Compose não subiu"
saudavel || falhar "/api/health não respondeu ok"
[[ $(compose exec -T app id -u) != 0 ]] || falhar "o app roda como root"
[[ -z $(compose exec -T app find /app -name '.env*' -not -path '*/node_modules/*') ]] || falhar "há .env na imagem"
for arquivo in serwist/sw.js manifest.webmanifest icon-512.png offline; do
  curl -sf --max-time 10 -o /dev/null "http://localhost:$APP_PORT/$arquivo" || falhar "falta /$arquivo na imagem"
done
curl -sf --max-time 10 "http://localhost:$MAILPIT_WEB_PORT/readyz" >/dev/null || falhar "o Mailpit não respondeu"

curl -sf --max-time 10 -o /dev/null "http://localhost:$APP_PORT/api/auth/sign-up/email" \
  -H "content-type: application/json" \
  -d '{"name":"teste","username":"teste","email":"teste@example.com","password":"senha-de-teste"}' ||
  falhar "o cadastro não funcionou"
for _ in {1..20}; do
  curl -s "http://localhost:$MAILPIT_WEB_PORT/api/v1/messages" | grep "teste@example.com" >/dev/null && break
  sleep 0.5
done
curl -s "http://localhost:$MAILPIT_WEB_PORT/api/v1/messages" | grep "teste@example.com" >/dev/null ||
  falhar "o e-mail de confirmação não chegou"

echo "2. Persistência após down e up"
compose down
compose up -d --wait app || falhar "o Compose não voltou"
[[ $(sql "SELECT count(*) FROM \"user\" WHERE username = 'teste'") == 1 ]] || falhar "os dados não persistiram"

echo "3. Migration inválida impede o app de subir"
compose down
mkdir -p "$tmp/migrations/00000000000000_invalida"
echo "ISTO NAO E SQL;" >"$tmp/migrations/00000000000000_invalida/migration.sql"
echo 'provider = "postgresql"' >"$tmp/migrations/migration_lock.toml"
chmod -R a+rX "$tmp/migrations" && chmod a+x "$tmp"
cat >"$tmp/invalida.yml" <<YAML
services:
  migrate:
    volumes: ["$tmp/migrations:/app/prisma/migrations:ro"]
YAML
if compose -f docker-compose.yml -f "$tmp/invalida.yml" up -d --wait app >"$tmp/log" 2>&1; then
  falhar "o app subiu apesar da migration inválida"
fi
compose logs migrate | grep "00000000000000_invalida" >/dev/null || falhar "o migrate falhou por outro motivo"
[[ -z $(compose ps -q --status running app) ]] || falhar "o app está rodando"

echo "OK"
