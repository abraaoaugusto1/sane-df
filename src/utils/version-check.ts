/**
 * Utilitário para verificar compatibilidade de dependências
 * Este arquivo ajuda a identificar possíveis conflitos de versão
 */

export const checkDependencyVersions = () => {
  const issues: string[] = [];
  
  // Verifica se o React está na versão esperada
  try {
    const React = require('react');
    const reactVersion = React.version;
    
    if (!reactVersion.startsWith('18.')) {
      issues.push(`React version mismatch: expected 18.x, found ${reactVersion}`);
    }
  } catch (error) {
    issues.push('React not found or could not be imported');
  }
  
  return {
    isValid: issues.length === 0,
    issues
  };
};

// Configurações de build para produção
export const buildConfig = {
  // Configurações para evitar conflitos durante o build
  external: [],
  resolve: {
    alias: {
      // Resolve alguns conflitos comuns
      'react': 'react',
      'react-dom': 'react-dom'
    }
  }
};

export default checkDependencyVersions;