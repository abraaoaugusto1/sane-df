#!/usr/bin/env node

/**
 * Script de build otimizado para produção
 * Resolve conflitos de peer dependencies automaticamente
 */

const { execSync } = require('child_process');
const fs = require('fs');

console.log('🚀 Iniciando build para produção...\n');

// Passo 1: Limpar cache e node_modules se necessário
console.log('1. Verificando cache...');
try {
  if (fs.existsSync('node_modules')) {
    console.log('   ✓ node_modules encontrado');
  } else {
    console.log('   ⚠️ node_modules não encontrado, será criado');
  }
} catch (error) {
  console.log('   ⚠️ Erro ao verificar cache');
}

// Passo 2: Instalar dependências com configuração otimizada
console.log('\n2. Instalando dependências...');
try {
  execSync('npm install --legacy-peer-deps --no-audit --no-fund', { 
    stdio: 'inherit',
    env: { 
      ...process.env, 
      NODE_ENV: 'production',
      NPM_CONFIG_LEGACY_PEER_DEPS: 'true'
    }
  });
  console.log('   ✓ Dependências instaladas com sucesso');
} catch (error) {
  console.error('   ❌ Erro na instalação:', error.message);
  process.exit(1);
}

// Passo 3: Verificar integridade das dependências críticas
console.log('\n3. Verificando dependências críticas...');
const criticalDeps = ['react', 'react-dom', 'leaflet', 'vite'];
let allGood = true;

criticalDeps.forEach(dep => {
  try {
    require.resolve(dep);
    console.log(`   ✓ ${dep} - OK`);
  } catch (error) {
    console.log(`   ❌ ${dep} - ERRO`);
    allGood = false;
  }
});

if (!allGood) {
  console.error('\n❌ Dependências críticas em falta. Abortando...');
  process.exit(1);
}

// Passo 4: Executar build
console.log('\n4. Executando build...');
try {
  execSync('npm run build', { 
    stdio: 'inherit',
    env: { 
      ...process.env, 
      NODE_ENV: 'production',
      NODE_OPTIONS: '--max-old-space-size=4096'
    }
  });
  console.log('\n✅ Build concluído com sucesso!');
  console.log('\n📁 Arquivos de produção estão na pasta "dist"');
} catch (error) {
  console.error('\n❌ Erro no build:', error.message);
  console.log('\n💡 Dicas:');
  console.log('   - Verifique se há erros de TypeScript');
  console.log('   - Execute: npm run lint');
  console.log('   - Tente limpar o cache: rm -rf node_modules package-lock.json');
  process.exit(1);
}

console.log('\n🎉 Deploy pronto! Arquivos em ./dist/');