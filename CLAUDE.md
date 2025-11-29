# CLAUDE.md

Este arquivo fornece orientações ao Claude Code (claude.ai/code) ao trabalhar com código neste repositório.

## Visão Geral do Projeto

Modelo de site para corretor de imóveis. Este é um template Next.js 16 pronto para ser personalizado para qualquer corretor de imóveis.

## Stack Técnica

- **Framework:** Next.js 16.0.5 com App Router
- **React:** 19.2.0
- **Estilização:** Tailwind CSS 4.x com PostCSS
- **Linguagem:** TypeScript (modo strict)
- **Linting:** ESLint 9.x com presets Next.js e TypeScript

## Comandos

```bash
npm run dev      # Inicia servidor de desenvolvimento em localhost:3000
npm run build    # Cria build de produção
npm start        # Inicia servidor de produção (requer build primeiro)
npm run lint     # Executa ESLint
```

## Arquitetura

### Roteamento

Usa Next.js App Router (diretório `app/`). Páginas são Server Components por padrão.

### Estilização

- Classes utilitárias do Tailwind em todo o projeto
- Variáveis CSS customizadas para tema em `app/globals.css`
- Variáveis de fonte: `--font-geist-sans`, `--font-geist-mono`

### Aliases de Caminho

Importar da raiz usando `@/*` (ex: `import { Component } from '@/components/Button'`)

## Arquivos Principais

| Arquivo | Propósito |
|---------|-----------|
| `app/layout.tsx` | Layout raiz com metadata e fontes |
| `app/page.tsx` | Página inicial (landing page do corretor) |
| `app/globals.css` | Estilos globais e diretivas Tailwind |
| `next.config.ts` | Configuração do Next.js |
| `tsconfig.json` | Configuração do TypeScript |

## Personalização do Template

Este template foi projetado para ser facilmente personalizável:

1. **Informações de contato**: Edite as variáveis no início de `app/page.tsx`
2. **Imóveis**: Modifique o array `properties` em `app/page.tsx`
3. **Cores**: Ajuste as variáveis CSS em `app/globals.css`
4. **Imagens**: Substitua as imagens na pasta `public/`

## Notas de Workflow

- **Git push:** Não fazer push automaticamente a cada alteração. Só fazer push quando o usuário pedir explicitamente.
