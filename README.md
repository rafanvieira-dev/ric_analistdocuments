# Omeka S · Ambiente de treinamento

Repositório reformulado para funcionar exclusivamente como simulador didático de operações do Omeka S, orientado pelo Manual do Usuário do Omeka S e pela Cartilha LABOGAD — Descrição arquivística do Acervo Estácio 100 Anos (versão de 08/12/2026).

## Princípio de isolamento

- A interface não carrega o antigo Sistema RiC.
- Não há Firebase Authentication, Firestore, API do Omeka S ou conexão com acervo de produção.
- Os dados são fictícios e ficam no armazenamento local do navegador, sob a chave `omeka_s_training_v1`.
- O botão de reinicialização (a implementar na interface) deverá apagar somente essa chave.
- O histórico antigo permanece no Git e só deve ser recuperado mediante solicitação expressa do usuário nesta conversa.

## Estrutura didática inicial

- Painel administrativo
- Sites
- Itens
- Mídias (cadastro de metadados simulado; não envia arquivos)
- Conjuntos de itens
- Vocabulários
- Modelos de recurso
- Usuários e perfis simulados
- Módulos (estado de instalação simulado)
- Tarefas
- Configurações
- Assets
- Exercícios LABOGAD

## Base metodológica

Os modelos e campos iniciais seguem a tabela da Cartilha LABOGAD, seção 4, e as regras da seção 5. A cartilha define níveis de preenchimento próprios do projeto; eles não devem ser apresentados como exigências universais do RiC ou do Omeka S.

A Sinopse do Carnaval 2027 é usada como exercício. Informações marcadas na cartilha como “a confirmar” ou “a validar” devem permanecer sinalizadas.

## Limitações desta primeira etapa

Esta é uma primeira fundação navegável, não uma reprodução integral de todas as funcionalidades do Omeka S. Algumas áreas ainda são representações didáticas e serão ampliadas em etapas posteriores: gestão de páginas e navegação dos sites, upload real de mídias, configuração completa de vocabulários, tarefas assíncronas, configurações avançadas, assets e integração funcional dos módulos.

## Execução

Aplicação estática: publique o conteúdo de `static/` no serviço de hospedagem utilizado pelo projeto. Não é necessário iniciar servidor Python nem configurar Firebase para o simulador.
