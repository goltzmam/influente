# Grupo Influente

Use Node.js 24 e instale com `npm ci`.

Antes de enviar alterações para deploy, execute `npm run lint`, `npm run build` e `npm run typecheck`, nessa ordem. Faça um teste funcional da página ou rota que mudou.

O deploy usa a integração Git da Vercel. Para tarefas com publicação autorizada, envie o commit validado à branch de produção configurada no projeto Vercel e acompanhe o status do deploy pelo SHA. Se o build falhar, leia os logs, corrija a causa, repita as verificações locais e envie um novo commit. Confirme a resposta HTTP da URL de produção quando houver acesso. Se faltar permissão para o GitHub ou para os logs do deploy, informe o bloqueio específico.
