# 📱 Projeto Shape V — PWA

## Como instalar e usar no celular

### PASSO 1 — Criar conta na Vercel (grátis)
1. Acesse https://vercel.com
2. Clique em "Sign Up"
3. Escolha "Continue with GitHub"
4. Crie uma conta no GitHub se não tiver (também grátis)

---

### PASSO 2 — Subir o projeto no GitHub
1. Acesse https://github.com e faça login
2. Clique em "New repository"
3. Nome: `projeto-shape-v`
4. Deixe público e clique em "Create repository"
5. Na página seguinte, clique em "uploading an existing file"
6. Arraste TODOS os arquivos desta pasta para a área de upload
7. Clique em "Commit changes"

---

### PASSO 3 — Deploy na Vercel
1. Volte para https://vercel.com
2. Clique em "Add New Project"
3. Conecte sua conta GitHub
4. Selecione o repositório `projeto-shape-v`
5. Clique em "Deploy"
6. Aguarde ~2 minutos
7. Você receberá uma URL tipo: `projeto-shape-v.vercel.app` ✅

---

### PASSO 4 — Instalar no celular como app

**No iPhone (Safari):**
1. Abra a URL no Safari
2. Toque no ícone de compartilhar (quadradinho com seta)
3. Role e toque em "Adicionar à Tela Inicial"
4. Toque em "Adicionar"
5. O ícone "Shape V" aparece na tela igual a um app! ✅

**No Android (Chrome):**
1. Abra a URL no Chrome
2. Toque nos 3 pontinhos (menu)
3. Toque em "Adicionar à tela inicial"
4. Confirme
5. Pronto! ✅

---

## Tecnologias
- React 18
- PWA (Progressive Web App)
- LocalStorage (dados salvos no celular)
- Funciona offline após primeira abertura
- Deploy grátis na Vercel

---

## Estrutura de arquivos
```
shapev/
├── public/
│   ├── index.html       ← Página principal
│   ├── manifest.json    ← Config do PWA
│   └── sw.js            ← Service Worker (offline)
├── src/
│   ├── index.js         ← Entrada React
│   └── App.js           ← App completo (7 telas)
├── package.json         ← Dependências
└── vercel.json          ← Config deploy
```
