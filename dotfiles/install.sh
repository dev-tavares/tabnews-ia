#!/usr/bin/env bash
set -euo pipefail

if [[ "$(uname -m)" != x86_64 ]] || ! command -v apt-get >/dev/null; then
  echo "Este instalador requer um Codespace Ubuntu/Debian x86_64." >&2
  exit 1
fi

if ! command -v google-chrome >/dev/null; then
  temp_dir=$(mktemp -d)
  trap 'rm -f "$temp_dir/chrome.deb"; rmdir "$temp_dir"' EXIT
  curl -fsSL --retry 3 https://dl.google.com/linux/direct/google-chrome-stable_current_amd64.deb -o "$temp_dir/chrome.deb"
  sudo apt-get update -qq
  sudo env DEBIAN_FRONTEND=noninteractive apt-get install -y --no-install-recommends "$temp_dir/chrome.deb"
fi

if ! node -e 'process.exit(Number(process.versions.node.split(".")[0]) >= 24 ? 0 : 1)' 2>/dev/null; then
  export NVM_DIR="${NVM_DIR:-/usr/local/share/nvm}"
  if [[ ! -s "$NVM_DIR/nvm.sh" ]]; then
    echo "Instale o Node.js 24 ou use a imagem padrão do Codespaces com NVM." >&2
    exit 1
  fi
  source "$NVM_DIR/nvm.sh"
  nvm install 24
fi

prefix="$HOME/.local/share/codex-tools"
mkdir -p "$HOME/.local/bin"
npm install --prefix "$prefix" --no-audit --no-fund @openai/codex@0.177.4 chrome-devtools-mcp@1.16.0
bin="$prefix/node_modules/.bin"
node_bin=$(command -v node)
# Usa o mesmo Node mesmo em shells que carregam outra versão pelo NVM.
for tool in codex chrome-devtools-mcp; do
  printf '#!/usr/bin/env bash\nexec %q %q "$@"\n' "$node_bin" "$bin/$tool" > "$HOME/.local/bin/$tool"
  chmod +x "$HOME/.local/bin/$tool"
done

path_line='export PATH="$HOME/.local/bin:$PATH"'
for rc in "$HOME/.bashrc" "$HOME/.zshrc"; do
  grep -Fqx "$path_line" "$rc" 2>/dev/null || printf '\n%s\n' "$path_line" >> "$rc"
done
export PATH="$HOME/.local/bin:$PATH"
codex mcp add chrome-devtools -- "$HOME/.local/bin/chrome-devtools-mcp" \
  --headless --isolated --executablePath="$(command -v google-chrome)" --no-usage-statistics

node <<'JS'
const fs = require("node:fs");
const file = (process.env.CODEX_HOME || process.env.HOME + "/.codex") + "/config.toml";
let config = fs.readFileSync(file, "utf8");
const line = 'status_line = ["used-tokens", "total-input-tokens", "total-output-tokens", "context-remaining", "five-hour-limit", "weekly-limit", "model-name"]';
if (!/^\s*status_line\s*=/m.test(config)) {
  const section = /^\[tui\][ \t]*(?:#.*)?$/m;
  config = section.test(config)
    ? config.replace(section, "$&\n" + line)
    : config + "\n[tui]\n" + line + "\n";
  fs.writeFileSync(file, config, { mode: 0o600 });
}
JS

google-chrome --version
codex --version
codex mcp get chrome-devtools
echo "Abra um novo terminal e execute codex login para entrar na sua conta."
