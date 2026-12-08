# Grupo Influente

Landing page institucional em Next.js App Router e TypeScript. Use Node.js 24 e npm.

```sh
npm ci
npm run dev
```

A página principal está na rota `/`. As cinco páginas de empresa são pré-renderizadas em `/empresas/[slug]`.

```sh
npm run lint
npm run build
npm run typecheck
npm run start
```

Para deploy na Vercel, importe o repositório usando o preset Next.js. O projeto não depende de variáveis de ambiente.

## Conteúdo

- Empresas, indicadores, municípios e links das lojas são configurados em `app/site-data.ts`. A apresentação de cada empresa pode ser ampliada em `app/company-stories.ts`. Uma nova empresa usa o layout padrão até receber uma direção de arte própria.
- As assinaturas tipográficas temporárias do grupo e das empresas estão em `components/brand.tsx` e `app/page.tsx`. O ícone segue a assinatura temporária.
- Os arquivos em `public/images` são imagens editoriais ilustrativas. Substitua-os pelos materiais oficiais quando estiverem disponíveis.
- Os botões de download da UPPLIN aparecem quando suas URLs oficiais são preenchidas.
