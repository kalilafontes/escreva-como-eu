# Escreva Como Eu — Design do Gerador

## Objetivo

Criar a primeira experiência funcional do **Escreva Como Eu**: um gerador de mensagens personalizadas que coleta contexto, intenção, destinatário, tom e restrições, e mostra três versões mockadas de uma mensagem.

O foco da V1 é o gerador. Histórico, Favoritos, Meu estilo e Modelos aparecem na navegação, mas não implementam seus fluxos completos nesta entrega.

## Experiência do produto

A aplicação usa um *workspace editorial*: sidebar fixa, área central de criação e painel de resultados à direita no desktop. A experiência deve ser silenciosa, espaçosa e direta, evitando a aparência de formulários corporativos.

O tema usa superfícies neutras quentes e violeta/índigo como acento. O modo claro e o escuro são controlados por tokens CSS semânticos, com preferência persistida no navegador. Os estilos de componente usam CSS Modules, sem TailwindCSS.

### Fluxo de criação

O formulário central apresenta sete blocos revisáveis, sem bloquear a navegação entre eles:

1. Canal: WhatsApp, Email, LinkedIn, Instagram, Slack ou Outro.
2. Destinatário: Chefe, Colega, Cliente, Amigo, Família ou Outro.
3. Objetivo: Agradecer, Pedir ajuda, Dar feedback, Cobrar, Convidar, Pedir desculpas ou Outro.
4. Situação: texto livre obrigatório.
5. Tom: seleção múltipla entre Profissional, Gentil, Divertido, Direto, Empático e Inspirador.
6. Restrições: Parecer grosseiro, frio, formal demais ou carente.
7. Emojis: escolha única entre “Usar emojis” e “Não usar emojis”.

O botão “Gerar minhas mensagens” somente exige a situação. Valores neutros iniciais são aceitos para os demais campos. A escolha padrão de emoji é “Não usar emojis”, para evitar inserir intimidade não solicitada; quando selecionada, a opção “Usar emojis” pede uso moderado e coerente com o contexto. Durante a geração, o painel mostra skeletons. No término, os resultados entram com uma transição discreta de fade e slide.

### Resultados

São exibidos três cards: Versão Natural, Versão Curta e Versão Divertida. Cada card oferece copiar para a área de transferência, editar inline e favoritar. Um quarto card explica, em tópicos, como as escolhas de contexto, tom e restrições influenciaram o texto.

Antes da primeira geração, o painel exibe um estado vazio explicativo. Após gerar, deve existir uma ação de refinamento preparada visualmente, mas sem conversa com IA nesta V1.

### Responsividade e acessibilidade

No mobile, o formulário fica em primeiro plano e o painel de resultados passa a um drawer/aba inferior expansível. No tablet, a grade adapta larguras sem perder hierarquia. Chips e checkboxes são operáveis por teclado, o foco é visível e as ações têm rótulos acessíveis e contraste suficiente.

## Arquitetura

```text
src/
  app/                    # Providers, rotas e composição global
  features/
    message-generator/    # Formulário, schema, serviço e resultados
    writing-profile/      # Card “Seu estilo” e seus dados mockados
  shared/
    components/           # Componentes visuais reutilizáveis
    hooks/                # Tema, clipboard e breakpoints
    lib/                  # Utilitários sem dependência de feature
    types/                # Tipos compartilhados
  mocks/                  # Opções, perfil, histórico e mensagens
  styles/                 # Tokens de tema e estilos globais
```

O módulo `message-generator` é composto por formulário, schema Zod, tipos, serviço de geração e componentes de resultado. Componentes de UI genéricos ficam em `shared/components`; regras de geração e tipos de domínio permanecem na feature.

As rotas secundárias recebem páginas leves de estado inicial. Elas não simulam recursos fora do escopo desta V1.

## Contrato com o backend futuro

O cliente não recebe nem armazena o token da OpenAI. A camada de geração é isolada por uma interface:

```ts
interface MessageGenerationService {
  generateMessages(input: MessageGenerationInput): Promise<MessageGenerationResult>;
}
```

Nesta V1, `mockMessageGenerationService` retorna dados mockados com uma latência controlada. O backend futuro será integrado com uma implementação `apiMessageGenerationService` que chama `POST /api/messages`. O servidor será responsável por armazenar o token da OpenAI, validação, montagem do prompt, limites de uso e eventual streaming.

## Decisões técnicas

- React, TypeScript estrito e Vite para a base da aplicação.
- CSS Modules para encapsular estilos por componente, com variáveis CSS para tokens de tema e `globals.css` para reset, tipografia e regras globais.
- React Hook Form e Zod para formulário tipado e validação centralizada.
- React Router para a rota funcional do gerador e páginas iniciais das demais seções.
- Framer Motion apenas em transições de estado e feedbacks leves.
- TanStack Query não será usado enquanto não existir uma fonte de dados remota.
- `localStorage` encapsulado em hooks apenas para preferência de tema e favoritos mockados.
- ESLint, Prettier, Vitest e Testing Library como guardrails de qualidade.

## Riscos e extensões previstas

- Streaming de IA: a fronteira do serviço permite adicionar atualizações incrementais sem alterar cards e formulário.
- Perfil de escrita: isolado em uma feature para suportar importação/análise de textos depois.
- Histórico e favoritos reais: entidades e mocks separados da camada visual.
- Edição/refinamento: cards expõem ações independentes, sem acoplamento ao serviço mockado.
- Localização: copy deve ficar próxima de cada feature e não espalhada nos componentes compartilhados.

## Fora de escopo

- Backend, autenticação e armazenamento remoto.
- Chamada direta à OpenAI pelo navegador.
- Histórico completo, modelos e configuração completa de perfil de escrita.
- Conversa de refinamento baseada em IA.
