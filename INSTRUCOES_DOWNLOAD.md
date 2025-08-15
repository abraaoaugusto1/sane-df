# 📥 Como Baixar e Hospedar o Site Sane DF

## 🔽 Download do Projeto

### Opção 1: Via GitHub (Recomendado)
1. **Conectar ao GitHub:**
   - No topo direito do editor Lovable, clique no botão GitHub
   - Conecte sua conta GitHub se ainda não estiver conectada
   - Clique em "Push to GitHub" para criar um repositório

2. **Baixar do GitHub:**
   ```bash
   git clone https://github.com/SEU_USUARIO/NOME_DO_REPOSITORIO.git
   cd NOME_DO_REPOSITORIO
   ```

### Opção 2: Download Direto
1. **Modo Dev no Lovable:**
   - Ative o "Dev Mode" no canto superior esquerdo
   - Copie todos os arquivos manualmente
   - Crie a estrutura de pastas no seu computador

## 📁 Estrutura do Projeto
```
sane-df/
├── public/           # Arquivos estáticos
├── src/
│   ├── components/   # Componentes reutilizáveis
│   ├── pages/        # Páginas da aplicação
│   ├── assets/       # Imagens e arquivos
│   └── lib/          # Utilitários
├── package.json      # Dependências
├── vite.config.ts    # Configuração do Vite
└── tailwind.config.ts # Configuração do Tailwind
```

## 🚀 Executar Localmente

### Pré-requisitos
- Node.js (versão 18 ou superior)
- npm ou yarn

### Comandos
```bash
# Instalar dependências
npm install

# Executar em modo desenvolvimento
npm run dev

# Compilar para produção
npm run build

# Visualizar build de produção
npm run preview
```

## 🌐 Opções de Hospedagem

### 1. Vercel (Recomendado - Gratuito)
1. Acesse [vercel.com](https://vercel.com)
2. Conecte sua conta GitHub
3. Selecione o repositório do projeto
4. Deploy automático a cada push

### 2. Netlify (Gratuito)
1. Acesse [netlify.com](https://netlify.com)
2. Conecte GitHub ou faça upload da pasta `dist/`
3. Configure build: `npm run build`
4. Pasta de publicação: `dist`

### 3. GitHub Pages (Gratuito)
1. No repositório GitHub, vá em Settings > Pages
2. Selecione GitHub Actions como source
3. Crie arquivo `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [ main ]
jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm install
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

### 4. Hospedagem Própria
1. Compile o projeto: `npm run build`
2. Upload da pasta `dist/` para seu servidor
3. Configure servidor web (Apache/Nginx) para SPA

#### Configuração Nginx:
```nginx
server {
    listen 80;
    server_name seu-dominio.com;
    root /path/to/dist;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

## 🔧 Configurações Importantes

### Variáveis de Ambiente
Se usar recursos que precisam de API keys, crie arquivo `.env`:
```
VITE_MAPBOX_TOKEN=sua_chave_aqui
```

### URLs Base
Para hospedagem em subpasta, edite `vite.config.ts`:
```typescript
export default defineConfig({
  base: '/nome-da-subpasta/',
  // outras configurações...
});
```

## 📝 Customizações Pós-Download

### Trocar Conteúdo
- **Vídeos:** Edite `src/pages/VideoEducativo.tsx`
- **Dados do Mapa:** Edite `src/pages/MapaInterativo.tsx`
- **Textos:** Edite arquivos em `src/pages/`
- **Cores:** Edite `src/index.css` e `tailwind.config.ts`

### Adicionar Arquivos
- **Documentos:** Coloque em `public/documents/`
- **Imagens:** Coloque em `src/assets/`
- **Dados:** Crie em `src/data/`

## 🆘 Solução de Problemas

### Erro de Dependências
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build Falha
- Verifique se todas as importações estão corretas
- Confirme que não há arquivos TypeScript com erros
- Execute `npm run build` localmente primeiro

### Site não Carrega
- Verifique se é uma Single Page Application (SPA)
- Configure redirects para o arquivo `index.html`
- Verifique URLs base e caminhos de assets

## 📞 Suporte
Para dúvidas técnicas:
1. Verifique o console do navegador (F12)
2. Consulte logs de build da hospedagem
3. Revise a documentação do React/Vite

---
**Sane DF** - Desenvolvido para fins acadêmicos e sociais