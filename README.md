# Lumem

MVP de monitoramento e análise de perfis do Instagram com insights gerados por IA.

## 🚀 Funcionalidades

- ✅ Adicionar perfis do Instagram (handle)
- ✅ Coleta diária de posts do feed (últimas 24h)
- ✅ Geração de resumo em bullet points (LLM)
- ✅ Análise de sentimento de comentários (positivo/neutral/negativo)
- ✅ Alerta de post "viral" quando engajamento ≥ 2.5× da média do perfil
- ✅ Entrega por e-mail (Resend) e painel web

## 🏗️ Arquitetura

Este projeto segue os princípios de **Clean Architecture**:

```
/src
  /domain              # Entidades e VOs puros (sem dependências externas)
    /entities          # Entidades de domínio
    /value-objects     # Value Objects
    /services          # Regras de negócio puras
    /repositories      # Interfaces (ports)
  /application         # Casos de uso (orquestram domain + ports)
    /use-cases         # Use cases da aplicação
    /dto               # Data Transfer Objects
    /mappers           # Mapeadores entre camadas
  /infrastructure      # Adapters (adapta ports p/ libs externas)
    /db                # Prisma client, repositórios concretos
    /externals         # Integrações externas
      /instagram       # Instagram Graph API / Mock adapter
      /email           # Resend client
      /jobs            # Inngest
      /cache           # Upstash Redis
    /config            # Configurações (env, auth, etc.)
  /presentation        # Next.js (UI) - App Router, components
    /app               # App Router (Next.js 15)
    /components        # React components
    /lib               # Utilitários de UI
  /emails              # Templates react-email
  /tests               # Testes unitários e e2e
```

## 🛠️ Stack Tecnológica

- **Framework**: Next.js 15 (App Router, RSC, Server Actions)
- **Linguagem**: TypeScript (strict mode)
- **Estilização**: Tailwind CSS + shadcn/ui
- **Autenticação**: NextAuth v5 (email + Google)
- **Banco de Dados**: Prisma + PostgreSQL
- **Email**: Resend + react-email
- **Background Jobs**: Inngest
- **Cache**: Upstash Redis
- **Testes**: Vitest + Playwright
- **Monitoramento**: Sentry + OpenTelemetry
- **CI/CD**: GitHub Actions + Vercel

## 📋 Pré-requisitos

- Node.js 20+
- pnpm 9+
- PostgreSQL (ou usar Neon/Supabase)

## 🚀 Instalação

1. Clone o repositório:

```bash
git clone https://github.com/pedroribeirodev/lumem.git
cd lumem
```

2. Instale as dependências:

```bash
pnpm install
```

3. Configure as variáveis de ambiente:

```bash
cp .env.example .env
```

Edite o arquivo `.env` e preencha as credenciais necessárias.

4. Configure o banco de dados:

```bash
pnpm prisma:migrate
pnpm prisma:generate
```

5. Execute o projeto em desenvolvimento:

```bash
pnpm dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

## 🧪 Testes

```bash
# Testes unitários
pnpm test

# Testes unitários (watch mode)
pnpm test:watch

# Testes E2E
pnpm test:e2e
```

## 📦 Build

```bash
pnpm build
```

## 🔍 Linting e Formatação

```bash
# Lint
pnpm lint

# Format
pnpm format

# Format check
pnpm format:check

# Type check
pnpm type-check
```

## 🗄️ Prisma

```bash
# Gerar Prisma Client
pnpm prisma:generate

# Criar migration
pnpm prisma:migrate

# Abrir Prisma Studio
pnpm prisma:studio
```

## 📝 Git Workflow

Este projeto segue um **Git Commit Guard** rigoroso. Antes de qualquer commit:

1. O desenvolvedor/Devin deve **pausar**
2. Mostrar `git status`
3. Mostrar `git diff --staged`
4. **Aguardar aprovação explícita** com a mensagem "APROVADO"

Veja detalhes completos em [tools/guard-commit.md](./tools/guard-commit.md).

## 🌐 Deploy

### Vercel (Frontend + Backend)

```bash
vercel
```

### Banco de Dados

Recomendado: Neon ou Supabase (PostgreSQL serverless)

## 📚 Documentação Adicional

- [Next.js 15 Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [shadcn/ui](https://ui.shadcn.com)
- [NextAuth.js v5](https://authjs.dev)

## ⚠️ Importante

### Instagram API

O projeto está configurado para usar a **Instagram Graph API** (requer contas Business/Creator). Para perfis pessoais não suportados, há um `MockInstagramAdapter` documentado que mantém o contrato estável para troca futura.

**Não utilizamos scraping** e respeitamos os Termos de Serviço do Instagram.

## 📄 Licença

MIT

## 👥 Contribuindo

PRs são bem-vindos! Antes de contribuir, leia o [Git Commit Guard](./tools/guard-commit.md).

---

Desenvolvido com ❤️ por [@pedroribeirodev](https://github.com/pedroribeirodev)
