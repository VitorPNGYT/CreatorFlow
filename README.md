# CreatorFlow

CreatorFlow é um espaço de trabalho mobile-first para organizar a produção de conteúdo: ideias, gravações, edições, publicações, lives e rotina financeira.

## Versão 0.4.0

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
- Exportação de todos os dados para um arquivo JSON.
- Importação e restauração de backups JSON, com validação do arquivo e confirmação antes de substituir os dados locais.

## Executar

Sirva a pasta do projeto por um servidor HTTP local. Para testar instalação PWA e service worker, use HTTPS ou localhost. Não há dependências de build.

## Armazenamento e limitações

Os dados ficam no localStorage do navegador e neste dispositivo. Esta versão não oferece contas, sincronização ou backup em nuvem. O backup JSON é manual e deve ser guardado pelo usuário fora do navegador. Também não há notificações agendadas ou integração com redes sociais. O assistente atual gera um resumo local, não usa um modelo de IA conectado.

## Próximas etapas

1. Lembretes e notificações locais.
2. Exportação e importação de dados.
3. Backend seguro para autenticação, sincronização e backup.
4. Integrações oficiais com plataformas e recursos de IA.


## Licença

Distribuído sob a licença MIT. Consulte o arquivo LICENSE.
