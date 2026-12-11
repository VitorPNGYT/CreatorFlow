# CreatorFlow

CreatorFlow é um espaço de trabalho mobile-first para organizar a produção de conteúdo: ideias, gravações, edições, publicações, lives e rotina financeira.

## Versão 0.5.0

- Dashboard com resumo da rotina.
- Agenda de conteúdos, projetos, tarefas e lives.
- Quadro de produção com sete etapas: Ideia, Roteiro, Gravação, Edição, Revisão, Agendado e Publicado.
- Movimentação dos conteúdos entre etapas diretamente no quadro.
- Checklists específicos para cada etapa, com caixas de seleção e indicador de progresso por conteúdo.
- Estado dos checklists salvo junto aos dados locais do conteúdo.
- Indicadores de quantidade por etapa.
- Controle local de receitas e despesas.
- Resumo local da rotina.
- Interface responsiva e instalável como PWA.
- Exportação e importação de backups JSON.
- Preparação para Android com Capacitor.
- Workflow do GitHub Actions para compilar um APK de teste (debug).

## Executar no navegador

Sirva a pasta do projeto por um servidor HTTP local. Para testar instalação PWA e service worker, use HTTPS ou localhost. A versão web não exige etapa de build.

## Compilar para Android

O projeto usa Capacitor para abrir a aplicação web em um contêiner Android nativo.

1. Instale Node.js 22, Java 21 e Android Studio com Android SDK 35.
2. Execute `npm install`.
3. Execute `npx cap add android` uma única vez.
4. Execute `npm run android:sync` para copiar a versão web atual.
5. Abra o projeto com `npm run android:open` ou compile pelo Android Studio.

Para gerar um APK debug pelo terminal, entre na pasta `android` e execute:

```bash
./gradlew assembleDebug
```

O APK será criado em `android/app/build/outputs/apk/debug/app-debug.apk`.

### Compilar sem Android Studio no celular

O workflow **Build Android APK** em GitHub Actions compila o projeto na nuvem. Acesse a aba Actions do repositório, escolha o workflow e use **Run workflow**. Ao terminar, baixe o artefato `CreatorFlow-Android-debug` na execução. O artefato fica disponível por 14 dias.

Cada push na branch `main` que altere os arquivos da aplicação ou da configuração Android também inicia uma compilação.

## Armazenamento e limitações

Os dados ficam no armazenamento local do aplicativo/dispositivo. A versão atual não oferece contas, sincronização ou backup em nuvem. O backup JSON é manual. O assistente gera um resumo local, não usa um modelo de IA conectado.

Esta é uma compilação de teste (debug), não uma versão assinada para publicação na Play Store. Os recursos de importação e exportação de arquivos devem ser testados no Android real, pois o comportamento do seletor e do download pode variar no WebView.

## Próximas etapas

1. Testar instalação e navegação no Android.
2. Verificar persistência dos dados ao fechar e reabrir o app.
3. Testar importação e exportação de backup no Android.
4. Ajustar ícone, splash screen e comportamento nativo conforme os testes.
5. Backend seguro para autenticação, sincronização e backup.
6. Integrações oficiais com plataformas e recursos de IA.

## Licença

Distribuído sob a licença MIT. Consulte o arquivo LICENSE.
