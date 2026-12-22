#!/usr/bin/env bash
# Sobe a versão de produção com um link HTTPS temporário, para testar o app no celular.
#   ./scripts/celular.sh         sobe tudo e mostra o link; de novo, atualiza o app e mantém o link
#   ./scripts/celular.sh parar   fecha o link; o app volta a http://localhost:3000
set -euo pipefail
cd "$(dirname "$0")/.."
export COMPOSE_PROFILES=celular

fechar_tunel() { docker compose rm -sf tunel >/dev/null 2>&1; }
falhar() { echo "FALHOU: $1" >&2; exit 1; }
link_do_tunel() {
  docker compose logs --no-log-prefix tunel 2>/dev/null |
    grep -oE 'https://[a-z0-9]+(-[a-z0-9]+)+\.trycloudflare\.com' | tail -n 1 || true
}

[[ -f .env ]] || falhar "falta o .env; veja \"Preparação\" no README"

case "${1:-}" in
  "") ;;
  parar)
    fechar_tunel || falhar "não foi possível fechar o túnel"
    echo "Link fechado."
    docker compose up -d --wait app || falhar "o app não voltou ao endereço local"
    echo "O app voltou ao endereço do .env."
    exit ;;
  *) falhar "opção desconhecida: $1" ;;
esac

# Um túnel aberto é mantido: trocar o link obrigaria a reinstalar o app no celular.
link=""
if [[ -n $(docker compose ps -q --status running tunel) ]]; then link=$(link_do_tunel); fi

if [[ -z $link ]]; then
  # Se algo falhar daqui em diante, não deixa um endereço público aberto.
  trap 'fechar_tunel || true' EXIT
  echo "Abrindo o túnel..."
  docker compose up -d --force-recreate tunel
  for _ in {1..40}; do
    link=$(link_do_tunel)
    [[ -n $link ]] && break
    sleep 1
  done
  [[ -n $link ]] || { docker compose logs --tail 20 tunel >&2; falhar "o túnel não abriu"; }
fi

echo "Subindo o app..."
# O endereço vai só para esta subida; o .env não muda.
BETTER_AUTH_URL=$link docker compose up -d --build --wait app mailpit ||
  falhar "o app não subiu; confira se o \`npm run dev\` não está usando a mesma porta"

echo "Conferindo o link..."
pronto=""
for _ in {1..30}; do
  if [[ $(curl -s --max-time 10 "$link/api/health" || true) == '{"status":"ok"}' ]]; then
    pronto=1
    break
  fi
  sleep 2
done
[[ -n $pronto ]] || falhar "$link não respondeu"
trap - EXIT

cat <<FIM

Abra no celular: $link

E-mails de confirmação: http://$(docker compose port mailpit 8025), neste computador.
Qualquer pessoa com o link chega à tela de login. Ao terminar: ./scripts/celular.sh parar
FIM
