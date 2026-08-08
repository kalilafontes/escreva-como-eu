# Escreva Como Eu — Gerador de Mensagens Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construir o frontend responsivo do gerador de mensagens, usando dados mockados e preparado para consumir um backend seguro no futuro.

**Architecture:** O domínio e a interface de geração ficam em `features/message-generator`, enquanto os componentes visuais genéricos ficam em `shared`. A interface `MessageGenerationService` é implementada inicialmente por um adaptador mockado; uma futura implementação HTTP deverá preservar o mesmo contrato e chamar o backend, que mantém o token da OpenAI.

**Tech Stack:** React, TypeScript estrito, Vite, CSS Modules, React Hook Form, Zod, React Router, Framer Motion, Vitest e Testing Library.

## Global Constraints

- Foco funcional da V1: somente o gerador de mensagens; rotas secundárias são estados iniciais navegáveis.
- Nunca expor, receber ou persistir token da OpenAI no frontend.
- Canal deve incluir WhatsApp, Email, LinkedIn, Instagram, Slack e Outro.
- O formulário tem sete decisões: canal, destinatário, objetivo, situação, tom, restrições e emojis.
- Emojis possuem opções únicas `use` e `avoid`; o padrão é `avoid`.
- A situação é o único campo obrigatório para gerar.
- Tema claro e escuro usam variáveis CSS semânticas e a escolha persiste localmente.
- Não usar TailwindCSS, Redux nem TanStack Query nesta V1.
- Não fazer staging, commits ou push para Git durante esta implementação.
- O mobile mostra resultados em drawer/aba inferior expansível.

---

## Estrutura de arquivos planejada

```text
src/
  app/App.tsx
  app/router.tsx
  features/message-generator/
    components/{AvoidSelector,EmojiSelector,GeneratorForm,MessageCard,ResultsPanel,ToneSelector}.tsx
    lib/message-generator.schema.ts
    services/{message-generation.service,mock-message-generation.service}.ts
    types/message-generator.types.ts
  features/writing-profile/components/WritingProfileCard.tsx
  mocks/{generator-options,history,message-versions,profile}.ts
  shared/components/{Button,Card,Chip,EmptyState,SectionTitle,Sidebar,Skeleton,Step,TextArea}.tsx
  shared/hooks/{use-clipboard,use-theme}.ts
  shared/lib/cn.ts
  shared/types/theme.ts
  styles/globals.css
  **/*.module.css          # Estilos encapsulados de componentes e features
  test/setup.ts
```

### Task 1: Inicializar o projeto e a infraestrutura de qualidade

**Files:**
- Create: `package.json`
- Create: `vite.config.ts`
- Create: `tsconfig.json`
- Create: `eslint.config.js`
- Create: `.prettierrc`
- Create: `index.html`
- Create: `src/main.tsx`
- Create: `src/test/setup.ts`

**Interfaces:**
- Produces: comando `npm run dev`, `npm run build`, `npm run lint`, `npm run test` e ambiente de teste jsdom.

- [ ] **Step 1: Criar o teste de fumaça da aplicação**

```tsx
import { render, screen } from '@testing-library/react';
import { App } from './app/App';

it('renders the message generator page', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Criar mensagem' })).toBeVisible();
});
```

- [ ] **Step 2: Executar o teste para confirmar a falha inicial**

Run: `npm run test -- --run src/app/App.test.tsx`

Expected: FAIL porque os arquivos e dependências ainda não existem.

- [ ] **Step 3: Configurar Vite, TypeScript estrito, CSS Modules, ESLint, Prettier e Vitest**

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "lint": "eslint .",
    "test": "vitest"
  }
}
```

Configurar `strict: true` em `tsconfig.json`, carregar `src/styles/globals.css` em `src/main.tsx`, habilitar importações `*.module.css` na tipagem do projeto e registrar `@testing-library/jest-dom/vitest` em `src/test/setup.ts`. Não instalar nem configurar TailwindCSS.

- [ ] **Step 4: Criar uma implementação mínima de `App` para passar no teste**

```tsx
export function App() {
  return <h1>Criar mensagem</h1>;
}
```

- [ ] **Step 5: Verificar a fundação**

Run: `npm run test -- --run src/app/App.test.tsx && npm run lint && npm run build`

Expected: todos os comandos terminam com código 0.

### Task 2: Definir o domínio, as opções e os mocks de geração

**Files:**
- Create: `src/features/message-generator/types/message-generator.types.ts`
- Create: `src/features/message-generator/lib/message-generator.schema.ts`
- Create: `src/mocks/generator-options.ts`
- Create: `src/mocks/message-versions.ts`
- Create: `src/mocks/profile.ts`
- Create: `src/mocks/history.ts`
- Test: `src/features/message-generator/lib/message-generator.schema.test.ts`

**Interfaces:**
- Produces: `MessageGenerationInput`, `MessageVersion`, `MessageGenerationResult`, `emojiPreferenceSchema` e `messageGenerationSchema`.
- Consumes: Zod.

- [ ] **Step 1: Escrever testes de schema para situação e emoji**

```ts
it('requires a non-empty situation', () => {
  expect(() => messageGenerationSchema.parse({ ...validInput, situation: '' })).toThrow();
});

it('defaults emoji preference to avoid', () => {
  expect(messageGenerationSchema.parse({ situation: 'Obrigada pela ajuda' }).emojiPreference).toBe('avoid');
});
```

- [ ] **Step 2: Executar os testes para confirmar a falha inicial**

Run: `npm run test -- --run src/features/message-generator/lib/message-generator.schema.test.ts`

Expected: FAIL porque schema e tipos não existem.

- [ ] **Step 3: Criar tipos, schema e dados mockados tipados**

```ts
export type EmojiPreference = 'use' | 'avoid';

export interface MessageGenerationInput {
  channel: Channel;
  recipient: Recipient;
  goal: Goal;
  situation: string;
  tones: Tone[];
  avoidances: Avoidance[];
  emojiPreference: EmojiPreference;
}

export interface MessageVersion {
  id: 'natural' | 'short' | 'fun';
  label: string;
  content: string;
}
```

Definir `channelOptions` com Slack e `emojiOptions` com os valores `use` e `avoid`. `messageGenerationSchema` deve fornecer valores neutros para todos os campos, exceto `situation`, e usar `z.string().trim().min(1, 'Conte brevemente o que aconteceu.')` para a situação.

- [ ] **Step 4: Executar os testes do domínio**

Run: `npm run test -- --run src/features/message-generator/lib/message-generator.schema.test.ts`

Expected: PASS.

### Task 3: Criar serviço mockado com o contrato do backend futuro

**Files:**
- Create: `src/features/message-generator/services/message-generation.service.ts`
- Create: `src/features/message-generator/services/mock-message-generation.service.ts`
- Test: `src/features/message-generator/services/mock-message-generation.service.test.ts`

**Interfaces:**
- Consumes: `MessageGenerationInput` e `MessageGenerationResult` da Task 2.
- Produces: `MessageGenerationService` com `generateMessages(input: MessageGenerationInput): Promise<MessageGenerationResult>` e `mockMessageGenerationService`.

- [ ] **Step 1: Escrever o teste do adaptador mockado**

```ts
it('returns three named message versions and explanations', async () => {
  const result = await mockMessageGenerationService.generateMessages(validInput);
  expect(result.versions.map((version) => version.id)).toEqual(['natural', 'short', 'fun']);
  expect(result.explanations).toHaveLength(3);
});
```

- [ ] **Step 2: Executar o teste para confirmar a falha inicial**

Run: `npm run test -- --run src/features/message-generator/services/mock-message-generation.service.test.ts`

Expected: FAIL porque o serviço não existe.

- [ ] **Step 3: Implementar a interface e o adaptador**

```ts
export interface MessageGenerationService {
  generateMessages(input: MessageGenerationInput): Promise<MessageGenerationResult>;
}

export const mockMessageGenerationService: MessageGenerationService = {
  async generateMessages(input) {
    await new Promise((resolve) => window.setTimeout(resolve, 800));
    return buildMockMessageGenerationResult(input);
  },
};
```

Gerar mensagens determinísticas a partir do mock e incluir ou remover emojis conforme `input.emojiPreference`. Não incluir URL, chave, SDK ou token da OpenAI.

- [ ] **Step 4: Executar o teste do adaptador**

Run: `npm run test -- --run src/features/message-generator/services/mock-message-generation.service.test.ts`

Expected: PASS.

### Task 4: Construir tokens de tema, hooks e componentes visuais compartilhados

**Files:**
- Create: `src/styles/globals.css`
- Create: `src/shared/components/shared-ui.module.css`
- Create: `src/shared/types/theme.ts`
- Create: `src/shared/hooks/use-theme.ts`
- Create: `src/shared/hooks/use-clipboard.ts`
- Create: `src/shared/lib/cn.ts`
- Create: `src/shared/components/{Button,Card,Chip,SectionTitle,Step,TextArea,Skeleton,EmptyState}.tsx`
- Test: `src/shared/hooks/use-theme.test.tsx`
- Test: `src/shared/components/Chip.test.tsx`

**Interfaces:**
- Produces: `Theme`, `useTheme()`, `useClipboard()`, `Button`, `Card`, `Chip`, `Step`, `TextArea` e componentes de apoio.

- [ ] **Step 1: Escrever testes para tema e chip selecionável**

```tsx
it('persists the selected dark theme', () => {
  const { result } = renderHook(() => useTheme());
  act(() => result.current.setTheme('dark'));
  expect(localStorage.getItem('escreva-como-eu-theme')).toBe('dark');
});

it('announces its selected state', () => {
  render(<Chip selected>Gentil</Chip>);
  expect(screen.getByRole('button', { name: 'Gentil', pressed: true })).toBeVisible();
});
```

- [ ] **Step 2: Executar os testes para confirmar a falha inicial**

Run: `npm run test -- --run src/shared/hooks/use-theme.test.tsx src/shared/components/Chip.test.tsx`

Expected: FAIL porque os hooks e componentes não existem.

- [ ] **Step 3: Implementar tokens e primitives acessíveis**

```css
:root {
  --surface: 38 33% 98%;
  --foreground: 240 12% 14%;
  --accent: 250 76% 60%;
}

[data-theme='dark'] {
  --surface: 240 12% 10%;
  --foreground: 32 30% 95%;
  --accent: 252 84% 72%;
}
```

`Chip` deve renderizar `button` com `aria-pressed`; `Button` deve oferecer variantes `primary`, `secondary` e `ghost`; `TextArea` deve encaminhar a ref; `useClipboard` deve fornecer feedback transitório de cópia. Aplicar a aparência em `shared-ui.module.css`, usando tokens de `globals.css`, sem classes Tailwind.

- [ ] **Step 4: Executar os testes das primitives**

Run: `npm run test -- --run src/shared/hooks/use-theme.test.tsx src/shared/components/Chip.test.tsx`

Expected: PASS.

### Task 5: Montar shell, rotas e sidebar

**Files:**
- Create: `src/app/router.tsx`
- Modify: `src/app/App.tsx`
- Create: `src/shared/components/Sidebar.tsx`
- Create: `src/shared/components/Sidebar.module.css`
- Create: `src/features/writing-profile/components/WritingProfileCard.tsx`
- Create: `src/features/writing-profile/components/WritingProfileCard.module.css`
- Test: `src/app/router.test.tsx`

**Interfaces:**
- Consumes: `WritingProfileCard` e primitives da Task 4.
- Produces: `App` com provider de tema, `AppRouter`, sidebar e páginas iniciais das rotas secundárias.

- [ ] **Step 1: Escrever testes de navegação e sidebar**

```tsx
it('shows all requested navigation links', () => {
  render(<App />);
  expect(screen.getByRole('link', { name: 'Nova mensagem' })).toBeVisible();
  expect(screen.getByRole('link', { name: 'Histórico' })).toBeVisible();
  expect(screen.getByRole('link', { name: 'Favoritos' })).toBeVisible();
  expect(screen.getByRole('link', { name: 'Meu estilo' })).toBeVisible();
  expect(screen.getByRole('link', { name: 'Modelos' })).toBeVisible();
});
```

- [ ] **Step 2: Executar o teste para confirmar a falha inicial**

Run: `npm run test -- --run src/app/router.test.tsx`

Expected: FAIL porque o shell e as rotas não existem.

- [ ] **Step 3: Criar composição da aplicação**

```tsx
<div className={styles.appShell}>
  <Sidebar />
  <main className={styles.content}><Outlet /></main>
</div>
```

Definir `appShell` em CSS Module com grid de 248 px no desktop e uma coluna nos tamanhos menores. Adicionar logo “Escreva Como Eu”, item ativo para “Nova mensagem”, alternador de tema e `WritingProfileCard` no rodapé da sidebar. O card mostra a porcentagem mockada e o botão “Editar meu estilo”. As quatro rotas secundárias renderizam `EmptyState` com o título correspondente.

- [ ] **Step 4: Executar os testes de navegação**

Run: `npm run test -- --run src/app/router.test.tsx`

Expected: PASS.

### Task 6: Implementar o formulário do gerador

**Files:**
- Create: `src/features/message-generator/components/{GeneratorForm,ToneSelector,AvoidSelector,EmojiSelector}.tsx`
- Create: `src/features/message-generator/components/GeneratorForm.module.css`
- Modify: `src/app/router.tsx`
- Test: `src/features/message-generator/components/GeneratorForm.test.tsx`

**Interfaces:**
- Consumes: schema e opções da Task 2; `Step`, `Chip` e `TextArea` da Task 4.
- Produces: `GeneratorForm({ onGenerate(input: MessageGenerationInput): Promise<void> })`.

- [ ] **Step 1: Escrever os testes de interação essenciais**

```tsx
it('includes Slack and submits emoji preference', async () => {
  const onGenerate = vi.fn().mockResolvedValue(undefined);
  render(<GeneratorForm onGenerate={onGenerate} />);
  await user.click(screen.getByRole('button', { name: 'Slack' }));
  await user.click(screen.getByRole('button', { name: 'Usar emojis' }));
  await user.type(screen.getByLabelText('O que aconteceu?'), 'Quero agradecer o apoio.');
  await user.click(screen.getByRole('button', { name: /gerar minhas mensagens/i }));
  expect(onGenerate).toHaveBeenCalledWith(expect.objectContaining({ channel: 'slack', emojiPreference: 'use' }));
});

it('shows a helpful error when situation is empty', async () => {
  render(<GeneratorForm onGenerate={vi.fn()} />);
  await user.click(screen.getByRole('button', { name: /gerar minhas mensagens/i }));
  expect(await screen.findByText('Conte brevemente o que aconteceu.')).toBeVisible();
});
```

- [ ] **Step 2: Executar os testes para confirmar a falha inicial**

Run: `npm run test -- --run src/features/message-generator/components/GeneratorForm.test.tsx`

Expected: FAIL porque `GeneratorForm` não existe.

- [ ] **Step 3: Implementar formulário com React Hook Form e Zod**

```tsx
const form = useForm<MessageGenerationInput>({
  resolver: zodResolver(messageGenerationSchema),
  defaultValues: messageGenerationSchema.parse({}),
});
```

Renderizar `SectionTitle` com “Criar mensagem” e o subtítulo definido na especificação. Organizar as sete decisões em `Step`; tom é multiseleção, restrições são checkboxes e emoji é seleção única. Desabilitar o botão durante `isSubmitting` e manter o foco no erro de situação ao falhar a validação.

- [ ] **Step 4: Executar os testes do formulário**

Run: `npm run test -- --run src/features/message-generator/components/GeneratorForm.test.tsx`

Expected: PASS.

### Task 7: Implementar painel de resultados e ações dos cards

**Files:**
- Create: `src/features/message-generator/components/{MessageCard,ResultsPanel}.tsx`
- Create: `src/features/message-generator/components/{MessageCard,ResultsPanel}.module.css`
- Modify: `src/app/router.tsx`
- Test: `src/features/message-generator/components/ResultsPanel.test.tsx`

**Interfaces:**
- Consumes: serviço da Task 3 e `useClipboard` da Task 4.
- Produces: `ResultsPanel({ status, result, onToggleFavorite })` e `MessageCard` com edição inline.

- [ ] **Step 1: Escrever testes dos estados e ações**

```tsx
it('renders an empty state before generation', () => {
  render(<ResultsPanel status="idle" result={null} onToggleFavorite={vi.fn()} />);
  expect(screen.getByText('Suas versões aparecerão aqui')).toBeVisible();
});

it('renders three versions and an explanation card after generation', () => {
  render(<ResultsPanel status="success" result={mockResult} onToggleFavorite={vi.fn()} />);
  expect(screen.getByText('Versão Natural')).toBeVisible();
  expect(screen.getByText('Versão Curta')).toBeVisible();
  expect(screen.getByText('Versão Divertida')).toBeVisible();
  expect(screen.getByText('Por que essas mensagens funcionam?')).toBeVisible();
});
```

- [ ] **Step 2: Executar os testes para confirmar a falha inicial**

Run: `npm run test -- --run src/features/message-generator/components/ResultsPanel.test.tsx`

Expected: FAIL porque os componentes não existem.

- [ ] **Step 3: Implementar estado do gerador e painel**

```tsx
const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
const [result, setResult] = useState<MessageGenerationResult | null>(null);

async function handleGenerate(input: MessageGenerationInput) {
  setStatus('loading');
  try {
    setResult(await mockMessageGenerationService.generateMessages(input));
    setStatus('success');
  } catch {
    setStatus('error');
  }
}
```

Usar `Skeleton` em `loading`, uma mensagem com botão “Tentar novamente” em `error`, e `AnimatePresence` para entrada dos cards. Cada `MessageCard` tem botões com nomes acessíveis para copiar, editar e favoritar; editar troca o texto por `TextArea` e oferece salvar/cancelar. O card de explicações usa a lista retornada pelo serviço.

- [ ] **Step 4: Executar os testes do painel**

Run: `npm run test -- --run src/features/message-generator/components/ResultsPanel.test.tsx`

Expected: PASS.

### Task 8: Finalizar composição responsiva, animações e verificação

**Files:**
- Modify: `src/app/router.tsx`
- Modify: `src/features/message-generator/components/ResultsPanel.tsx`
- Modify: `src/styles/globals.css`
- Create: `src/features/message-generator/components/GeneratorPage.module.css`
- Test: `src/app/App.test.tsx`

**Interfaces:**
- Consumes: formulário da Task 6 e painel da Task 7.
- Produces: página do gerador com três áreas no desktop e aba/drawer de resultados no mobile.

- [ ] **Step 1: Escrever o teste de composição da página**

```tsx
it('keeps the creation form and results region identifiable', () => {
  render(<App />);
  expect(screen.getByRole('main')).toBeVisible();
  expect(screen.getByRole('region', { name: 'Resultados das mensagens' })).toBeVisible();
});
```

- [ ] **Step 2: Executar o teste para confirmar a falha inicial**

Run: `npm run test -- --run src/app/App.test.tsx`

Expected: FAIL se as regiões semânticas ainda não estiverem presentes.

- [ ] **Step 3: Compor layout e comportamento mobile**

```tsx
<section className={styles.generatorLayout}>
  <GeneratorForm onGenerate={handleGenerate} />
  <aside aria-label="Resultados das mensagens" className={styles.desktopResults}>
    <ResultsPanel {...resultsProps} />
  </aside>
</section>
```

Definir a grade e breakpoints em `GeneratorPage.module.css`: formulário e painel de 420 px no desktop, uma coluna abaixo de 1280 px. No breakpoint abaixo de 1280 px, renderizar o mesmo `ResultsPanel` dentro de um drawer acionado por “Ver mensagens”. Usar `prefers-reduced-motion` para reduzir animações e limitar Framer Motion a opacidade, deslocamento curto e feedback de cópia.

- [ ] **Step 4: Executar a verificação completa**

Run: `npm run test -- --run && npm run lint && npm run build`

Expected: todos os testes passam, lint sem erros e build de produção concluído.

- [ ] **Step 5: Revisar manualmente em três larguras**

Abrir `npm run dev` e verificar 1440 px, 1024 px e 390 px. Confirmar: sidebar fixa no desktop, cards legíveis no tablet, drawer de resultados no mobile, tema alternável, foco de teclado visível, geração loading/success/error e cópia/edição/favorito operantes.

## Cobertura da especificação

- Fluxo de sete decisões, incluindo Slack e emoji: Tasks 2 e 6.
- Resultados com versões, cópia, edição, favorito, explicações e estados: Tasks 3 e 7.
- Layout de três áreas e sidebar com perfil: Task 5 e Task 8.
- Tema, acessibilidade e animações discretas: Tasks 4 e 8.
- Contrato seguro para backend futuro: Task 3.
- Qualidade, lint, formatação e testes: Task 1 e Task 8.
