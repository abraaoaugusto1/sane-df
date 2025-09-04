# Guia de Deploy - Saneamento Justo

Este documento contém instruções específicas para hospedar este projeto sem erros de dependências.

## 🚨 Problemas Comuns e Soluções

### Conflitos de Peer Dependencies

Os conflitos mostrados nas imagens foram resolvidos com as seguintes ações:

1. **React/React-DOM**: Mantidas nas versões 18.3.1 (compatível)
2. **React-Leaflet**: Downgrade para versão 4.2.1 (mais estável)  
3. **Radix UI**: Versões específicas compatíveis com React 18
4. **Floating UI**: Adicionada dependência necessária

## 📦 Versões Corretas das Dependências

```json
{
  "react": "^18.3.1",
  "react-dom": "^18.3.1", 
  "leaflet": "^1.9.4",
  "react-leaflet": "^4.2.1",
  "@floating-ui/react-dom": "^2.1.1",
  "@radix-ui/react-accordion": "^1.2.0",
  "@radix-ui/react-dropdown-menu": "^2.1.1"
}
```

## 🛠️ Comandos de Deploy Recomendados

### Para Vercel:
```bash
npm install --legacy-peer-deps
npm run build
```

### Para Netlify:
```bash
npm ci --legacy-peer-deps
npm run build
```

### Para Render/Railway:
```bash
npm install --force
npm run build
```

## ⚙️ Configurações do Build

O arquivo `vite.config.ts` foi otimizado com:

- **Dedupe**: Evita duplicação do React
- **OptimizeDeps**: Pré-carrega dependências críticas
- **Build Options**: Configurações para compatibilidade

## 🐛 Se os Erros Persistirem

1. Limpe o cache:
   ```bash
   rm -rf node_modules package-lock.json
   npm install --legacy-peer-deps
   ```

2. Use o Node.js versão 18 ou 20 (não 22+)

3. Configure variáveis de ambiente no host:
   ```
   NODE_VERSION=18
   NPM_CONFIG_LEGACY_PEER_DEPS=true
   ```

## 📋 Checklist de Deploy

- [ ] Node.js 18.x ou 20.x
- [ ] `--legacy-peer-deps` habilitado
- [ ] Cache limpo antes do build
- [ ] Build command: `npm run build`
- [ ] Output directory: `dist`

## 🆘 Suporte

Se ainda houver problemas, os logs específicos ajudarão a identificar a causa exata.