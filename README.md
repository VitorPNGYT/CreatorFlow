# CreatorFlow

Espaço de trabalho mobile-first para organizar ideias, gravações, edições, publicações, lives e rotina financeira.

## Versão 0.6.0

- Dashboard, projetos, tarefas, lives e controle financeiro.
- Agenda com calendário mensal e conteúdos por data.
- Quadro Kanban de produção com sete etapas e checklists por etapa.
- Backup local JSON com importação e exportação.
- Lembretes de tarefas e conteúdos com notificação do navegador quando o ambiente oferece suporte e o app está ativo.
- Configuração de endpoint de IA seguro, com exemplo de proxy Cloudflare Worker em `workers/creatorflow-ai.js`.
- Conta e sincronização Supabase opcional, com SQL e políticas RLS em `supabase/schema.sql`.
- Atalhos para os painéis oficiais de YouTube, TikTok, Meta e Twitch.
- Preparação Android com Capacitor e compilação APK no GitHub Actions.

## Android

O workflow **Build Android APK** compila o projeto na nuvem. Acesse Actions, abra a execução mais recente e baixe o artefato `CreatorFlow-Android-debug`. O artefato fica disponível por 14 dias.

## Lembretes

Ative em Configurações e conceda permissão de notificação. O agendador verifica datas quando o aplicativo está aberto/em execução. Notificações garantidas com o aplicativo totalmente fechado ainda exigem um agendador nativo Android e devem ser validadas em aparelho real.

## Assistente com IA

O app não contém chave de API. Implante `workers/creatorflow-ai.js` como Cloudflare Worker, configure `OPENAI_API_KEY` como secret e informe a URL do Worker em Configurações. Configure também limites de uso/rate limiting no Cloudflare antes de compartilhar o endpoint publicamente. O custo do provedor é de quem configura a chave.

## Conta e sincronização na nuvem

1. Crie um projeto Supabase.
2. Execute `supabase/schema.sql` no SQL Editor.
3. Copie a Project URL e a chave publicável (anon) para Configurações.
4. Crie uma conta e entre no app.
5. Use Sincronizar agora.

As políticas RLS do SQL restringem cada linha ao usuário autenticado. Nunca use a chave `service_role` no aplicativo. A sincronização é manual nesta versão; não há sincronização automática em segundo plano nem resolução avançada de conflitos.

## YouTube e TikTok

A área de Configurações oferece atalhos aos painéis oficiais. Publicação automática, leitura de métricas e OAuth ainda não estão ativados: exigem cadastro de aplicativo, aprovação, credenciais e escopos oficiais de cada plataforma. O app não simula essas conexões.

## Desenvolvimento

Sirva a pasta por HTTP/HTTPS para testar PWA. Para Android, use Node.js 22, Java 21, Android SDK 35, `npm install`, `npx cap add android` (uma vez) e `npm run android:sync`.

## Limitações importantes

- Os lembretes atuais dependem do app estar ativo e do suporte do ambiente.
- IA exige que o usuário implante e configure o proxy seguro.
- Nuvem exige projeto Supabase configurado pelo usuário.
- Integrações sociais são atalhos para os painéis, não APIs OAuth conectadas.
- APK debug é para teste, não distribuição final.
- Testar sincronização, notificações e backup no Android real antes de considerar produção.

## Licença

MIT. Consulte `LICENSE`.
