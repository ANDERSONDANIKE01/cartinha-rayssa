# Entre Nós — Rayssa

Aplicativo web instalável (PWA), responsivo e sem dependências de build.

## O que já funciona
- Página inicial cinematográfica e responsiva.
- Convites de passeio com seleção e texto pronto para copiar/mandar.
- 12 perguntas para iniciar conversas.
- Mural de lembranças com criação e exclusão.
- Player incorporado do Spotify após inserir link de faixa, álbum ou playlist.
- Mensagens-surpresa.
- Instalação como aplicativo (PWA) e cache offline básico.
- Dados locais no navegador via `localStorage`.

## Como testar
Abra `index.html` em um navegador. Para testar instalação PWA e funcionamento offline, publique em HTTPS (GitHub Pages, Cloudflare Pages ou outro host estático). Service Worker não funciona em `file://`.

## Como publicar pelo Termux (GitHub Pages)
1. Extraia o ZIP.
2. Entre na pasta do projeto.
3. Envie os arquivos para o repositório GitHub que você usa para o projeto.
4. Ative GitHub Pages em Settings → Pages → Deploy from a branch → `main` → `/root`.

Exemplo de comandos (ajuste o nome do repositório):
```bash
pkg update
pkg install git
cd ~/entre_nos_rayssa
git init
git add .
git commit -m "Cria experiência Entre Nós"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/SEU_REPOSITORIO.git
git push -u origin main
```

Se o repositório já existir e tiver histórico, clone-o primeiro e copie os arquivos para dentro da pasta clonada, em vez de executar `git init`.

## Personalização
- Textos principais: `index.html`
- Perguntas, mensagens e comportamento: `app.js`
- Aparência: `styles.css`
- Nome, cores de instalação e ícone: `manifest.webmanifest` e `assets/icon.svg`

## Importante sobre dados e privacidade
Esta versão é front-end: lembranças e link do Spotify ficam salvos apenas no navegador/aparelho em que forem criados. Não existe sincronização entre Anderson e Rayssa, login, banco de dados ou painel administrativo nesta primeira versão. Para compartilhar as mesmas lembranças entre dois aparelhos, será necessário conectar um backend (por exemplo, Firebase) e configurar autenticação e regras de acesso. O app não envia mensagens sozinho e não controla a reprodução automática do Spotify.
