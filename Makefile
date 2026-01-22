# Makefile para Gen Docs
# Automatiza tarefas comuns de desenvolvimento, deploy e gerenciamento do Prisma

.PHONY: help install dev build start clean prisma-generate prisma-push prisma-migrate prisma-studio prisma-reset prisma-seed deploy format lint test

# Variáveis
NPM := npm
PRISMA := npx prisma
NEXT := npx next

##@ Comandos Gerais

help: ## Mostra esta mensagem de ajuda
	@echo "Uso: make [comando]"
	@echo ""
	@echo "Comandos disponíveis:"
	@awk 'BEGIN {FS = ":.*##"; printf "\n"} /^[a-zA-Z_-]+:.*?##/ { printf "  \033[36m%-20s\033[0m %s\n", $$1, $$2 } /^##@/ { printf "\n\033[1m%s\033[0m\n", substr($$0, 5) } ' $(MAKEFILE_LIST)

install: ## Instala todas as dependências
	@echo "📦 Instalando dependências..."
	$(NPM) install
	@echo "✅ Dependências instaladas!"

clean: ## Remove arquivos e pastas temporárias
	@echo "🧹 Limpando arquivos temporários..."
	rm -rf .next
	rm -rf node_modules/.cache
	rm -rf dist
	@echo "✅ Limpeza concluída!"

clean-all: clean ## Remove tudo, incluindo node_modules
	@echo "🧹 Removendo node_modules..."
	rm -rf node_modules
	@echo "✅ Limpeza completa!"

##@ Desenvolvimento

dev: ## Inicia o servidor de desenvolvimento
	@echo "🚀 Iniciando servidor de desenvolvimento..."
	$(NPM) run dev

build: ## Cria build de produção
	@echo "🏗️  Criando build de produção..."
	$(NPM) run build
	@echo "✅ Build concluído!"

start: ## Inicia o servidor de produção
	@echo "🚀 Iniciando servidor de produção..."
	$(NPM) start

lint: ## Verifica problemas de código
	@echo "🔍 Verificando código..."
	$(NPM) run lint

format: ## Formata o código com Prettier (se configurado)
	@echo "✨ Formatando código..."
	$(NPM) run format || echo "⚠️  Script format não encontrado"

##@ Prisma - Database

prisma-generate: ## Gera o Prisma Client
	@echo "⚙️  Gerando Prisma Client..."
	$(PRISMA) generate
	@echo "✅ Prisma Client gerado!"

prisma-push: ## Sincroniza schema com o banco (sem migrations)
	@echo "📤 Sincronizando schema com o banco..."
	$(PRISMA) db push
	@echo "✅ Schema sincronizado!"

prisma-migrate: ## Cria e aplica uma nova migration
	@echo "📝 Criando migration..."
	@read -p "Nome da migration: " name; \
	$(PRISMA) migrate dev --name $$name
	@echo "✅ Migration aplicada!"

prisma-migrate-deploy: ## Aplica migrations em produção
	@echo "🚀 Aplicando migrations em produção..."
	$(PRISMA) migrate deploy
	@echo "✅ Migrations aplicadas!"

prisma-migrate-reset: ## Reseta o banco e reaplica todas as migrations
	@echo "⚠️  ATENÇÃO: Isso vai apagar todos os dados!"
	@read -p "Tem certeza? (s/N): " confirm; \
	if [ "$$confirm" = "s" ] || [ "$$confirm" = "S" ]; then \
		$(PRISMA) migrate reset --force; \
		echo "✅ Banco resetado!"; \
	else \
		echo "❌ Operação cancelada"; \
	fi

prisma-studio: ## Abre o Prisma Studio
	@echo "🎨 Abrindo Prisma Studio..."
	$(PRISMA) studio

prisma-seed: ## Executa o seed do banco de dados
	@echo "🌱 Executando seed..."
	$(PRISMA) db seed || echo "⚠️  Seed não configurado. Configure em package.json"
	@echo "✅ Seed executado!"

prisma-pull: ## Sincroniza schema a partir do banco existente
	@echo "⬇️  Sincronizando schema do banco..."
	$(PRISMA) db pull
	@echo "✅ Schema atualizado!"

prisma-validate: ## Valida o schema do Prisma
	@echo "✔️  Validando schema..."
	$(PRISMA) validate
	@echo "✅ Schema válido!"

##@ Setup Completo

setup: install prisma-generate ## Setup inicial completo do projeto
	@echo ""
	@echo "✅ Setup completo!"
	@echo ""
	@echo "📋 Próximos passos:"
	@echo "   1. Configure o arquivo .env com sua DATABASE_URL do Supabase"
	@echo "   2. Execute: make prisma-push (para criar as tabelas)"
	@echo "   3. Execute: make dev (para iniciar o servidor)"
	@echo ""

setup-db: prisma-push prisma-generate ## Configura o banco de dados (push + generate)
	@echo "✅ Banco configurado!"

##@ Deploy

deploy-prepare: clean install build prisma-migrate-deploy ## Prepara o projeto para deploy
	@echo "✅ Projeto pronto para deploy!"

deploy-vercel: deploy-prepare ## Deploy no Vercel
	@echo "🚀 Fazendo deploy no Vercel..."
	npx vercel --prod
	@echo "✅ Deploy concluído!"

##@ Utilitários

check-env: ## Verifica se as variáveis de ambiente estão configuradas
	@echo "🔍 Verificando variáveis de ambiente..."
	@if [ ! -f .env ]; then \
		echo "❌ Arquivo .env não encontrado!"; \
		echo "   Crie um arquivo .env com base no .env.example"; \
		exit 1; \
	fi
	@if ! grep -q "DATABASE_URL" .env; then \
		echo "⚠️  DATABASE_URL não encontrada no .env"; \
	else \
		echo "✅ DATABASE_URL configurada"; \
	fi
	@if ! grep -q "JWT_SECRET" .env; then \
		echo "⚠️  JWT_SECRET não encontrada no .env"; \
	else \
		echo "✅ JWT_SECRET configurada"; \
	fi

db-url: ## Mostra a DATABASE_URL configurada (sem senha)
	@if [ -f .env ]; then \
		grep "DATABASE_URL" .env | sed 's/:[^:@]*@/:[SENHA_OCULTA]@/'; \
	else \
		echo "❌ Arquivo .env não encontrado"; \
	fi

##@ Atalhos Úteis

quick-start: setup-db dev ## Setup rápido + iniciar dev

rebuild: clean install prisma-generate build ## Rebuild completo do projeto

update-deps: ## Atualiza todas as dependências
	@echo "📦 Atualizando dependências..."
	$(NPM) update
	@echo "✅ Dependências atualizadas!"

check-updates: ## Verifica atualizações disponíveis
	@echo "🔍 Verificando atualizações..."
	npx npm-check-updates

.DEFAULT_GOAL := help
