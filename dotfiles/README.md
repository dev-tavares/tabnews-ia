# Dotfiles para GitHub Codespaces

Use a imagem padrão do Codespaces em x86_64, com Bash, curl, sudo e Node.js 24 ou NVM.

1. Crie um repositório pessoal chamado `dotfiles` no GitHub.
2. Coloque `install.sh` e este README na raiz da branch padrão.
3. Em [Settings → Codespaces](https://github.com/settings/codespaces), ative a instalação automática de dotfiles e selecione o repositório.
4. Crie um Codespace e aguarde a instalação. Abra um novo terminal e execute `codex login`. Para autenticar pelo dispositivo, use `codex login --device-auth`.

Para instalar manualmente, execute `bash install.sh` na pasta deste arquivo. Confira o resultado com `google-chrome --version`, `codex --version` e `codex mcp get chrome-devtools`.

O instalador usa Chrome estável, Codex CLI 0.177.4 e Chrome DevTools MCP 1.16.0. O Chrome roda em modo headless com perfil temporário. O rodapé do Codex mostra tokens, contexto, limites e modelo. Uma configuração de rodapé existente tem prioridade.

O script instala os comandos pessoais em `~/.local/bin` e configura o PATH no Bash e no Zsh. A autenticação é individual em cada ambiente. Mantenha as credenciais fora do repositório.
