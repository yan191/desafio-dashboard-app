# Desafio Técnico Front-end — Arista Digital

## Objetivo

Desenvolver uma aplicação de gestão de chamados utilizando **Next.js**, **React**, **TypeScript** e **Tailwind CSS**, contemplando listagem, filtros, visualização de detalhes e interação básica com chamados.

---

# Definition of Done (DoD)

## Listagem de Chamados

- [x] Exibir chamados provenientes da API mock
- [x] Exibir pelo menos 40 chamados simulados
- [x] Exibir número, título, status, categoria, prioridade e responsável
- [ ] Exibir estado de carregamento (loading)
- [x] Exibir estado vazio quando não houver resultados
- [X] Exibir estado de erro para falhas na API

## Busca e Filtros

- [x] Busca por número do chamado
- [x] Busca por título
- [x] Filtro por status
- [x] Filtro por categoria
- [x] Busca e filtros funcionando em conjunto
- [ ] Opção para limpar filtros
- [x] Persistência dos filtros e busca após recarregar a página

## Navegação dos Dados

- [x] Implementar paginação ou scroll infinito
- [x] Navegação preservando filtros ativos

## Ação Rápida

- [x] Disponibilizar ao menos uma ação rápida na listagem
- [x] Atualizar a interface após execução da ação

## Detalhes do Chamado

- [X] Abrir página ou modal de detalhes
- [X] Exibir informações completas do chamado
- [X] Exibir histórico/comentários do chamado

## Comentários

- [X] Campo para adicionar novo comentário
- [X] Simulação de envio de comentário
- [X] Atualização visual da lista de comentários

## Responsividade

- [X] Funcionar adequadamente em desktop
- [X] Funcionar adequadamente em dispositivos móveis

## Qualidade Técnica

- [X] Projeto desenvolvido com Next.js + TypeScript
- [X] Tailwind CSS configurado
- [X] Tipagem dos modelos de dados
- [X] Estrutura de componentes organizada
- [X] Código sem erros de lint

---

# Decisões Arquiteturais

## 1.

**Decisão:**

> Utilizar query parameters como fonte da verdade para filtros, busca e paginação da listagem de chamados.

**Motivação:**

> Essa abordagem permite compartilhar facilmente o estado atual da tela através da URL, preservando filtros, busca e página atual entre navegações, atualizações da página e compartilhamento com outros usuários. Além disso, elimina a necessidade de estados globais para controle da listagem.

---

## 2.

**Decisão:**

> Utilizar JSON Server para simulação da API e Zustand para gerenciamento de estados locais da interface.

**Motivação:**

> O JSON Server permite simular rapidamente uma API REST durante o desenvolvimento, facilitando a evolução da aplicação sem dependência de um backend real. O Zustand foi utilizado apenas para estados de interface, como controle de menu e informações temporárias do usuário autenticado, mantendo a solução simples e preparada para futuras integrações com serviços reais.

---

## 3.

**Decisão:**

> Utilizar paginação tradicional em vez de scroll infinito para navegação dos chamados.

**Motivação:**

> A paginação permite representar completamente o estado da listagem através da URL, facilitando o compartilhamento, reprodução de cenários e navegação entre páginas. O scroll infinito dificultaria a persistência e compartilhamento do contexto atual da consulta, além de aumentar a complexidade da sincronização com filtros e busca.

# Trade-off

**O que foi conscientemente deixado de fazer:**

> Não foram implementados testes automatizados, validações avançadas de formulários, cache de dados ou integrações com uma API real. O foco foi priorizar a entrega dos requisitos funcionais do desafio, mantendo uma arquitetura organizada e preparada para evolução futura.

**Como seria implementado com mais tempo:**

> Com mais tempo, seriam adicionados testes automatizados para garantir a qualidade e confiabilidade da aplicação. Inicialmente seriam implementados testes unitários para regras de negócio, como transições de status dos chamados e lógica de paginação. Em seguida, seriam incluídos testes de integração para fluxos críticos, como autenticação, filtros, busca, paginação e atualização de status, reduzindo o risco de regressões e facilitando futuras evoluções do sistema.

---

# Dúvida para Produto

> Gostaria de entender melhor como o fluxo de atendimento de chamados funciona na operação real do cliente, quais são as principais dores dos usuários responsáveis pelo atendimento e quais informações são mais relevantes durante a análise e resolução de um chamado. Esse entendimento permitiria priorizar melhor os elementos visuais da interface, destacar métricas e informações críticas para o dia a dia da equipe e construir uma experiência mais aderente ao contexto de uso do produto.


---

# Processo de Construção

**Abordagem adotada:**

> Inicialmente foi definido um Definition of Done para orientar o desenvolvimento e garantir que todos os requisitos do desafio fossem atendidos. Em seguida, foram selecionadas as tecnologias mais adequadas para o contexto da aplicação, priorizando simplicidade, produtividade e facilidade de evolução futura.
>
> Também foram configurados arquivos de instrução (AGENTS) para garantir que a IA utilizasse corretamente as versões adotadas no projeto, especialmente Next.js 16 e HeroUI v3. Durante o desenvolvimento, foram definidos princípios de SOLID para orientar a componentização, organização das features e separação de responsabilidades, buscando manter o código legível, reutilizável e de fácil manutenção.
>
> Todo o código gerado foi revisado manualmente, realizando ajustes de nomenclatura, organização, tipagem e aderência aos padrões definidos para o projeto.

---

**Uso de ferramentas e IA:**

> A IA foi utilizada durante todo o processo de desenvolvimento como ferramenta de apoio para acelerar a implementação dentro do tempo disponível para o desafio. Todo o conteúdo gerado foi revisado criticamente e ajustado quando necessário para atender aos requisitos funcionais e aos padrões arquiteturais definidos.
>
> A IA também foi utilizada para revisar e melhorar a clareza da documentação presente neste README.
>
> Durante a etapa inicial do projeto, foi utilizado o Cursor para auxiliar na criação da estrutura base da aplicação e do layout inicial da dashboard. Após o término dos créditos disponíveis da ferramenta, o desenvolvimento continuou utilizando o ChatGPT de forma não integrada à IDE. A continuidade com o uso do GitHub Copilot não foi possível devido a problemas de autenticação no github.

---

# Como Executar

### Install dependencies

You can use one of them `npm`, `yarn`, `pnpm`, `bun`, Example using `npm`:

```bash
npm install
```

### Generate DB.json
```bash
npm run generate:db
```

### Run the json server

```bash
npm run start:db
```

### Run the development server

```bash
npm run dev
```

### Mocked user

```json
[
  {
    "id": "usr_demo_1",
    "email": "demo@example.com",
    "name": "Usuário demonstração",
    "role": "user",
    "password": "demo1234"
  },
  {
    "id": "usr_admin_1",
    "email": "admin@example.com",
    "name": "Administrador",
    "role": "admin",
    "password": "admin1234"
  }
]
```

## Technologies Used

- [Next.js 16](https://nextjs.org/docs/getting-started)
- [HeroUI v3](https://heroui.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Tailwind Variants](https://tailwind-variants.org)
- [TypeScript](https://www.typescriptlang.org/)
- [next-themes](https://github.com/pacocoursey/next-themes)

## License

Licensed under the [MIT license](https://github.com/heroui-inc/next-app-template/blob/main/LICENSE).
