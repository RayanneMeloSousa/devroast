# devroast

<p align="center">
  <img src="https://img.shields.io/github/license/RayanneMeloSousa/devroast" alt="License" />
  <img src="https://img.shields.io/github/issues/RayanneMeloSousa/devroast" alt="Issues" />
  <img src="https://img.shields.io/github/stars/RayanneMeloSousa/devroast" alt="Stars" />
</p>

<p align="center">
  <img src=".github/cover.png" alt="DevRoast Cover" width="600" />
</p>

Desafie seu código a ser roasted — brutalmente.

## O que é?

**devroast** é uma plataforma onde você cola seu código e recebe uma análise crítica e honesta (ou no modo roast total). O app avalia seu código e mostra o quão ruim ele está — rankeando os piores códigos em um leaderboard de vergonha.

Feito durante o **NLW da Rocketseat**.

## Funcionalidades

- **Paste & Roast**: Cole seu código e receba uma análise detalhada
- **Roast Mode**: Ative o modo Roast (máxima sarcasmo)
- **Shame Leaderboard**: Veja os piores códigos do internet rankeados por vergonha
- **Análise por Severidade**: Crítico, Warning, Good — seu código é julgado
- **Code Editor**: Editor integrado com syntax highlighting via Shiki
- **Persistência**: Código salvo em banco PostgreSQL com Drizzle ORM

## Tech Stack

- Next.js 16 (App Router)
- React 19
- Tailwind CSS v4
- Shiki (syntax highlighting)
- Drizzle ORM
- PostgreSQL
- Docker (docker-compose para desenvolvimento)

## Como rodar

### Pré-requisitos

- Node.js 18+
- pnpm
- Docker (opcional, para banco de dados)

### Instalação

```bash
# Clone o repositório
git clone https://github.com/RayanneMeloSousa/devroast.git
cd devroast

# Instale as dependências
pnpm install
```

### Configuração

Crie um arquivo `.env` na raiz do projeto:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/devroast
```

### Banco de dados

```bash
# Inicie o PostgreSQL com Docker
docker-compose up -d

# Execute as migrations
pnpm db:migrate

# (Opcional) Seed do banco
pnpm db:seed
```

### Executando

```bash
# Rodar desenvolvimento
pnpm dev

# Build de produção
pnpm build

# Rodar produção
pnpm start
```

O app estará disponível em `http://localhost:3000`

## Scripts Disponíveis

| Script | Descrição |
|--------|-----------|
| `pnpm dev` | Inicia o servidor de desenvolvimento |
| `pnpm build` | Build de produção |
| `pnpm start` | Inicia o servidor de produção |
| `pnpm lint` | Executa o linter |
| `pnpm db:generate` | Gera migrations do Drizzle |
| `pnpm db:migrate` | Executa as migrations |
| `pnpm db:studio` | Abre o Drizzle Studio |

## Contribuição

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/nova-funcionalidade`)
3. Commit suas mudanças (`git commit -m 'feat: nova funcionalidade'`)
4. Push para a branch (`git push origin feature/nova-funcionalidade`)
5. Abra um Pull Request

## Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

<p align="center">
  Feito com 💀 por <a href="https://github.com/RayanneMeloSousa">Rayanne Melo</a>
</p>
