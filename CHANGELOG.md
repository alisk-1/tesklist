# Changelog

Todas as mudanças importantes do Task List ficam registradas aqui.
O número da versão segue o formato A.B.C (MAJOR.MINOR.PATCH).

## [Unreleased]

### Adicionado
- Botão de modo escuro no cabeçalho. A escolha fica salva no navegador e, sem escolha salva,
  o site segue o tema do sistema.

## [1.0.1] - 2026-11-27

### Corrigido
- As tarefas eram perdidas ao recarregar a página. Agora ficam salvas no navegador (localStorage);
  se não houver nada salvo ou o valor estiver inválido, a lista começa vazia.

## [1.0.0] - 2026-11-27

### Adicionado
- Estrutura da página com cabeçalho, lista de tarefas e rodapé.
- Formulário para criar tarefas (entram como "Pendente").
- Filtro de tarefas por status: Todas, Pendentes e Concluídas.
- Spinner no botão "Adicionar" enquanto a tarefa é adicionada.
- Validação: o campo não aceita tarefa vazia ou só com espaços e mostra uma mensagem.

### Alterado
- Ajustes finais de margens e espaçamentos.
- Estilo de foco do formulário e do filtro reunido em uma regra só.
